import {getTopCategoryAPI} from '@/apis/category';
import { ref,onMounted } from 'vue';
import { onBeforeRouteUpdate, useRoute } from 'vue-router';
export function useCategory()
{
  const topCategory = ref([]);

const route = useRoute();

const getTopCategory = async (id=route.params.id) => {
  const res = await getTopCategoryAPI(id);
  topCategory.value = res.result;
};
onMounted(() => {
  getTopCategory()

})
onBeforeRouteUpdate((to) => {
  getTopCategory(to.params.id)
})
return {topCategory}
}
