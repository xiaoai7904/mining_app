<template>
  <div class="home">

  </div>
</template>

<script lang="ts">
import { defineComponent, reactive } from 'vue';
import { useHome, useCustomRouter } from 'src/hook'
import { onMounted } from 'vue';
export default defineComponent({
  setup() {
    const router = useCustomRouter();


    return { router };
  },
});
</script>
<style scoped lang="scss">
.home {}
</style>