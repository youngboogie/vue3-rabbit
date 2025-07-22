<script setup>
import HomeCategory from './components/HomeCategory.vue'
import HomeBanner from './components/HomeBanner.vue'
import HomeNew from './components/HomeNew.vue'
 import HomeHot from './components/HomeHot.vue'
import homeProduct from './components/HomeProduct.vue'
import HomePanel from './components/HomePanel.vue'
</script>

<template>
  <div class="container" style="height: 1200px;">

    <HomeCategory />
    <HomeBanner />
  </div>
  <HomeNew />
  <HomeHot />
  <homeProduct />
 <!--  <HomePanel title="新鲜好物" subtitle="新鲜好物 好多商品">
    <div>这里是新鲜好物的内容</div>
</HomePanel>
  <HomePanel title="人气推荐" subtitle="人气推荐 好多商品">
    <div>这里是人气推荐的内容</div>
  </HomePanel> -->
</template>
