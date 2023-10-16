<template>
    <div class="search">
        <Headers>
            <template #content>
                <van-search v-model="searchValue" show-action placeholder="请输入搜索关键词" @search="onSearch">
                    <template #action>
                        <div @click="onSearchBtn">搜索</div>
                    </template>
                </van-search>
            </template>
        </Headers>
        <div class="search-content">
            <div class="flex-between">
                <h2>历史搜索</h2>
                <van-icon name="delete-o" @click="delHistory" />
            </div>

            <div class="search-history">
                <span v-for="(item, index) in historySearchValue" :key="index">{{ item }}</span>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useLocalStorage } from 'src/hook'
import { XA_SEARCH_HISTORY } from 'src/common'

export default defineComponent({
    setup() {
        const { localStore } = useLocalStorage();
        const historyListStr = localStore.get(XA_SEARCH_HISTORY);
        const searchValue = ref('')
        const historySearchValue = ref<string[]>(historyListStr?.split(',') ?? [])

        const onSearch = (val: any) => {
            console.log(val)
        }

        const onSearchBtn = () => {
            console.log(searchValue.value)
            addHistoryCache()
        }

        const addHistoryCache = () => {
            if (!historySearchValue.value.includes(searchValue.value)) {
                if (historySearchValue.value.length > 20) {
                    historySearchValue.value.pop()
                }
                historySearchValue.value.push(searchValue.value)
                localStore.set(XA_SEARCH_HISTORY, historySearchValue.value.join(','))
            }
        }

        const delHistory = () => {
            localStore.remove(XA_SEARCH_HISTORY);
            historySearchValue.value = []
        }

        return { searchValue, historySearchValue, onSearch, onSearchBtn, delHistory }
    }
})
</script>

<style lang="scss" scoped>
.search {
    &-content {
        padding: 70px 15px 15px 15px;
        font-size: 14px;
    }

    &-history {
        padding: 20px 0;

        >span {
            margin-right: 15px;
            display: inline-block;
            background-color: #fff;
            border-radius: 25px;
            padding: 8px 15px;
        }
    }

    .van-search {
        height: 40px;
        flex: 1;
        margin-left: 30px;
    }
}
</style>