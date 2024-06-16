<template>
  <div class="lang">
    <MainHeader :title="$t('user_change_lang')" />
    <div class="lang-content">
      <LangList />
    </div>
  </div>
</template>

<script lang="ts" setup>
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import LangList from 'src/components/LangList/LangList.vue';

</script>

<style scoped lang="scss">
.lang {
  background-color: #fff;
  min-height: 100vh;

  &-content {
    padding: 20px 0 0 0;
  }
}
</style>