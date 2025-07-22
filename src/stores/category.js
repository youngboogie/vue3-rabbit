import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { onMounted } from 'vue'
import { getCategoryAPI } from '@/apis/layout'

export const useCategoryStore = defineStore('caregory', () => {
 const categoryList = ref([])
  const getCategory = async () => {
    const res = await getCategoryAPI()
    categoryList.value = res.result
  }

  onMounted(() => getCategory())


  return { categoryList,  getCategory}


})
