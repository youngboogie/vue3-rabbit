//管理用户数据相关
import { defineStore } from "pinia";
import { ref } from "vue";
import { loginAPI } from "../apis/user";
import { useCartStore}  from "./cartStore"
import { mergeCartAPI } from "@/apis/cart";
 export const useUserStore =defineStore('user',()=>
{
  const userInfo = ref({})
  const cartStore = useCartStore()
  const getUserInfo = async ({account,password}) =>
  {
     const res =await loginAPI({account,password})
     console.log(res)
    userInfo.value = res.result
    //合并购物车
  await (cartStore.cartList.map(item=>{
    return {
      skuId:item.skuId,
      selected:item.selected,
      count:item.count
    }
  }))
  cartStore.updateNewList()
  }

  const clearUserInfo = () =>
  {
    userInfo.value = {}
    cartStore.clearCart()

  }
  return {userInfo,getUserInfo,clearUserInfo}
},
{persist:true}
)
