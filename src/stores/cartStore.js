import { defineStore } from "pinia";
import { ref } from "vue";
import { computed } from "vue";
import { useUserStore } from "./userStore";
import { insertCartAPI, findNewCartListAPI ,delCartAPI } from "../apis/cart";
export const useCartStore = defineStore("cart", () => {
  const cartList = ref([]);
  const updateNewList = async () => {
    const res = await findNewCartListAPI();
    cartList.value = res.result;
  };
  const useStore=useUserStore()
  const isLogin = computed(() => useStore.userInfo.token)
  const addCart = async(goods) => {
    const {skuId,count}=goods
    //已添加过count +1
    //没有的话push
    if(isLogin.value)
    {
      await insertCartAPI({skuId,count})
      updateNewList()
      //登陆后

    }
    else{
      //本地逻辑
      const item=cartList.value.find((item)=>goods.skuId===item.skuId)
   if(item)
   {
    item.count+=goods.count
   }
   else
   {
    cartList.value.push(goods)
   }
    }

  }
  const delCart =async(skuId)=>{
    if(isLogin.value)
    {
         await delCartAPI([skuId])
      updateNewList()
    }
    else
    {
       const idx = cartList.value.findIndex((item) => item.skuId === item.skuId);
    cartList.value.splice(idx,1)
    }

  }
  //清除购物车
   const clearCart =async()=>{
    cartList.value = []
  }
  const singleCheck=(skuId,selected)=>{
    const item = cartList.value.find((item) => item.skuId === skuId);
    item.selected = selected;

  }
  const allCheck=(selected)=>{
    cartList.value.forEach((item)=>item.selected=selected)
  }
  //计算属性
   const allCount = computed(()=>cartList.value.reduce((a,c)=>a+c.count,0))
   const allPrice = computed(()=>cartList.value.reduce((a,c)=>a+c.count*c.price,0))
   const selectedCount = computed(()=>cartList.value.filter((item)=>item.selected).reduce((a,c)=>a+c.count,0))
  const selectedPrice = computed(()=>cartList.value.filter((item)=>item.selected).reduce((a,c)=>a+c.count*c.price,0))
   //是否全选
   const isAll = computed(()=>cartList.value.every((item)=>item.selected))
  return { cartList,allCount ,allPrice,isAll,selectedCount,selectedPrice,updateNewList,clearCart,addCart ,delCart,singleCheck,allCheck };
},
{
  persist:true
})
