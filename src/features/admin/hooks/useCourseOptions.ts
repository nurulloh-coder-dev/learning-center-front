import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import { fetchCourseList } from '../api/adminApi'

/** O'qituvchi formasidagi kurslar ro'yxati; faqat kerakli formada so'raladi. */
export function useCourseOptions(token: string, enabled: boolean) {
    return useQuery({
        enabled: Boolean(token) && enabled,
        queryKey: queryKeys.courses(),
        queryFn: () => fetchCourseList(token),
    })
}
