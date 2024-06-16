<template>
  <span :class="props.checked ? 'radioCircle-checked radioCircle' : 'radioCircle'"></span>
</template>

<script lang="ts" setup>
import { PropType } from 'vue';

const props = defineProps({
  checked: {
    type: Boolean as PropType<boolean>,
  }
})
</script>

<style lang="scss" scoped>
.radioCircle {
  display: inline-block;
  vertical-align: middle;
  border: 1px solid #9A9A9A;
  border-radius: 7px;
  width: 14px;
  height: 14px;
  font-size: 0;
  overflow: hidden;

  &-checked {
    position: relative;
    border-color: $primary;

    &:before,
    &:after {
      position: absolute;
      display: inline-block;
      content: '';
      background-color: $primary;
      height: 1px;
    }

    &:before {
      top: 7px;
      left: 1.5px;
      width: 4px;
      transform: rotate(45deg);
    }

    &:after {
      top: 6px;
      left: 3.5px;
      width: 7px;
      transform: rotate(135deg);
    }
  }
}
</style>