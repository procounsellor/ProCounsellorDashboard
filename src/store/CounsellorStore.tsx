import { create } from "zustand"
import { Counsellor } from "@/lib/types"
import axios from "axios"

type CounsellorStore = {
  counsellors: Counsellor[]
  loading: boolean
  error: string | null
  fetchCounsellor: () => Promise<void>
  hasFetched:boolean
}

export const useCounsellorStore = create<CounsellorStore>((set) => ({
  counsellors: [],
  loading: false,
  error: null,
  hasFetched: false,
  fetchCounsellor: async () => {
    set({ loading: true, error: null })
    try {
      const res = await axios.get<Counsellor[]>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/admin/getAllCounsellors?adminId=${process.env.NEXT_PUBLIC_ADMIN_ID}`,
        {
          headers: {
            Accept: "application/json",
            // Authorization: `Bearer ${token}`,
          },
          timeout: 10000,
        }
      )

      set({ counsellors: res.data, hasFetched:true, loading: false })
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message ?? err.message
        : "Random Error"
      set({ loading: false, error: message })
    }
  },
}))
