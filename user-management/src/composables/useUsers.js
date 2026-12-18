import { ref } from 'vue'
import { getAllUsers } from '@/api/userApi'

export function useUsers() {
  const users = ref([])
  const loading = ref(false)
  const error = ref('')

  const fetchAllUsers = async () => {
    loading.value = true
    error.value = ''
    try {
      const res = await getAllUsers()
      users.value = res.data
      console.log('users.value', users.value)

    } catch (err) {
      console.error(err)
      error.value = err.response?.data?.message || 'Error when loading user list'
    } finally {
      loading.value = false
    }
  }

  return {
    users,
    loading,
    error,
    fetchAllUsers,
  }
}
