import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, useSession } from "@/app/providers/useAuth";
import { useTheme } from "@/app/providers/useTheme";
import { errorMessage } from "@/shared/api";
import { useAttendanceRecords, useMe } from "@/shared/hooks";
import { useT } from "@/shared/i18n";
import { AppShell, ErrorBox, type PastLessonColumn } from "@/shared/ui";
import { useGroupStats } from "../hooks/useGroupStats";
import { useTodayLessons } from "../hooks/useTodayLessons";
import { attendanceSummary } from "../lib/attendanceSummary";
import { KAttendanceTable } from "../ui/KAttendanceTable";
import { KGroupList } from "../ui/KGroupList";
import { KLessonHero } from "../ui/KLessonHero";
import { KStatsSection } from "../ui/KStatsSection";
import { KTodayLessons } from "../ui/KTodayLessons";
import { StartLessonModal } from "../components/StartLessonModal";
import { StudentDetailModal } from "../components/StudentDetailModal";
import {
  canFilterByDayType,
  groupMatchesFilter,
  type DayFilter,
} from "../lib/dayParity";
import { lessonStartWarnings } from "../lib/lessonStartWarning";
import { useGroupInfo } from "../hooks/useGroupInfo";
import { useStartLesson } from "../hooks/useStartLesson";
import { useTeacherGroups } from "../hooks/useTeacherGroups";
import type { LessonDto, StudentDto } from "@/shared/types";

export function TeacherDashboardPage() {
  const { t } = useT();
  const session = useSession();
  const { stats } = useGroupStats(session.token);
  const { signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [dayFilter, setDayFilter] = useState<DayFilter>("all");
  // Bo'sh satr = "hali tanlanmagan"; bunda ro'yxatdagi birinchi guruh olinadi.
  const [pickedGroupId, setPickedGroupId] = useState("");
  const [activeLesson, setActiveLesson] = useState<LessonDto | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<StudentDto | null>(
    null,
  );
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);

  const { data: me } = useMe(session.token);
  const groupsQuery = useTeacherGroups(session.token);
  const allGroups = useMemo(() => groupsQuery.data ?? [], [groupsQuery.data]);
  // Bir render ichida bitta "hozir" — karta va hisob bir vaqtga qarasin.
  const now = new Date();
  const todayLessons = useTodayLessons(session.token, allGroups, now);

  // Guruh bitta bo'lsa tanlash qatori ortiqcha — nomi pastda sarlavhada bor.
  const showGroupPicker = allGroups.length > 1;
  // Filtr faqat backend `dayType` bergandagina foydali — aks holda u
  // hamma guruhni yashirib qo'yardi, shuning uchun umuman ko'rsatilmaydi.
  const showDayFilter = showGroupPicker && canFilterByDayType(allGroups);

  const visibleGroups = useMemo(
    () =>
      showDayFilter
        ? allGroups.filter((group) => groupMatchesFilter(group, dayFilter))
        : allGroups,
    [allGroups, dayFilter, showDayFilter],
  );

  // Tanlangan guruh filtrdan tushib qolsa, birinchisiga o'tamiz — aks holda
  // ekranda "guruh tanlanmagan" holati qolib ketardi.
  const selectedGroupId = visibleGroups.some(
    (group) => group.id === pickedGroupId,
  )
    ? pickedGroupId
    : (visibleGroups[0]?.id ?? "");

  const groupInfoQuery = useGroupInfo(session.token, selectedGroupId);
  const group = groupInfoQuery.data?.groupDto;
  const students = useMemo(
    () => groupInfoQuery.data?.studentDto ?? [],
    [groupInfoQuery.data],
  );

  // Dashboardda faqat joriy oy ko'rsatiladi — oy tanlash davomat ekranida.
  const { records } = useAttendanceRecords(session.token, selectedGroupId, 1);
  const pastColumns = useMemo<PastLessonColumn[]>(
    () =>
      records.map((record) => ({
        lessonId: record.id,
        lessonTitle: record.lessonTitle,
        date: record.date,
        attendanceMap: record.attendanceStudentMap ?? {},
      })),
    [records],
  );

  const startLesson = useStartLesson(session.token, (lesson) => {
    setActiveLesson(lesson);
    setIsLessonModalOpen(false);
  });

  function openAttendance() {
    // O'quvchilar ro'yxatini endi davomat ekrani o'zi guruh bo'yicha yuklaydi.
    navigate("/attendance", {
      state: { activeLesson, groupId: selectedGroupId },
    });
  }

  function switchGroup(groupId: string) {
    setPickedGroupId(groupId);
    // Yangi guruhda oldingi dars bannerini ko'rsatish noto'g'ri bo'lardi.
    setActiveLesson(null);
  }

  const isLoading = groupsQuery.isLoading || groupInfoQuery.isLoading;
  const loadError = groupsQuery.error ?? groupInfoQuery.error;

  const emptyTitle = !group
    ? allGroups.length === 0
      ? t("teacher.noGroups")
      : t("teacher.noGroupSelected")
    : t("teacher.noStudents");
  const emptyHint = !group
    ? allGroups.length === 0
      ? t("teacher.noGroupsHint")
      : t("teacher.pickGroup")
    : undefined;

  return (
    <AppShell
      subtitle={t("nav.home")}
      onSignOut={signOut}
      token={session.token}
      theme={theme}
      toggleTheme={toggleTheme}
      sidebarFooter={
        <KTodayLessons
          lessons={todayLessons}
          selectedId={selectedGroupId}
          now={now}
          onSelect={switchGroup}
        />
      }
    >
      {/* Kartasiz: bo'limlar faqat bo'sh joy va ingichka chiziq bilan
          ajraladi. Tartib — o'qituvchining ish ketma-ketligi: guruhni tanla,
          darsni boshla, ro'yxatga qara. */}
      {me?.fullName && (
        <p className="mb-4 text-sm text-fg-muted">
          {t("teacher.welcome", { name: me.fullName })}
        </p>
      )}

      {showGroupPicker && (
        <>
          <KGroupList
            groups={visibleGroups}
            selectedId={selectedGroupId}
            onSelect={switchGroup}
            dayFilter={showDayFilter ? dayFilter : undefined}
            onDayFilterChange={showDayFilter ? setDayFilter : undefined}
          />
          <div className="my-6 border-t border-border-base" />
        </>
      )}

      <KLessonHero
        group={group}
        activeLesson={activeLesson}
        canStart={Boolean(selectedGroupId)}
        onStart={() => setIsLessonModalOpen(true)}
        onOpenAttendance={openAttendance}
      />

      <section className="mt-8 mb-10 min-w-0">
        {/* Ro'yxat bo'sh bo'lsa sarlavha ham kerak emas — pastdagi matn yetarli. */}
        {students.length > 0 && (
          <h3 className="mb-2 text-sm font-semibold text-fg">
            {t("teacher.studentsCount", { count: students.length })}
          </h3>
        )}
        {isLoading && (
          <p className="text-sm text-fg-muted">{t("teacher.loadingGroup")}</p>
        )}
        {loadError && (
          <ErrorBox>
            {t("teacher.loadFailed", { message: errorMessage(loadError) })}
          </ErrorBox>
        )}
        {!isLoading && !loadError && group && students.length > 0 && (
          <KAttendanceTable
            students={students}
            pastColumns={pastColumns}
            onSelectStudent={setSelectedStudent}
          />
        )}
        {!isLoading && !loadError && (!group || students.length === 0) && (
          <div className="py-2">
            <p className="text-sm font-medium text-fg">{emptyTitle}</p>
            {emptyHint && <p className="mt-1 text-sm text-fg-muted">{emptyHint}</p>}
          </div>
        )}
      </section>

      <KStatsSection stats={stats} />

      {isLessonModalOpen && (
        <StartLessonModal
          groupName={group?.name}
          warnings={lessonStartWarnings(
            group?.timeTable?.dayType,
            [...records.map((record) => record.date), activeLesson?.lessonDate],
            new Date(),
          )}
          isPending={startLesson.isPending}
          error={startLesson.error}
          onSubmit={(topic) =>
            startLesson.mutate({ groupId: selectedGroupId, topic })
          }
          onClose={() => setIsLessonModalOpen(false)}
        />
      )}

      {selectedStudent && (
        <StudentDetailModal
          student={selectedStudent}
          summary={attendanceSummary(selectedStudent.id, pastColumns)}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </AppShell>
  );
}
