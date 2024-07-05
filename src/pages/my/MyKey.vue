<template>
  <div class="kyc">
    <MainHeader :title="$t('kyc_authentication')" />
    <div class="kyc-content">
      <div
        v-if="+registerDiskStore.identityStatus === 0"
        class="kyc-content-ing flex-center"
      >
        <img
          src="data:image/png;base64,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"
          alt=""
          class="w-192"
        />
        <div class="text-36">{{ $t('kyc_verified_ing_tips') }}</div>
      </div>
      <q-form v-else ref="myForm" @submit="submit" class="q-gutter-y-md column">
        <div class="kyc-content-item">
          <h2>{{ $t('kyc_name') }}</h2>
          <q-input
            :placeholder="$t('key_name_placeholder')"
            v-model="store.useAuth.name"
            outlined
            lazy-rules
            :rules="[
              (val) => (val && val.length > 0) || $t('key_name_placeholder'),
            ]"
          />
        </div>

        <div class="kyc-content-item">
          <h2>{{ $t('kyc_id_number') }}</h2>
          <q-input
            :placeholder="$t('key_id_number_placeholder')"
            v-model="store.useAuth.code"
            outlined
            lazy-rules
            :rules="[
              (val) =>
                (val && val.length > 0) || $t('key_id_number_placeholder'),
            ]"
          />
        </div>

        <div class="kyc-content-item">
          <van-field name="uploader">
            <template #input>
              <!-- <Upload capture="camera" @success="uploadSuccess1">
                <img class="id-phone" :src="store.useAuth.image1 || faceIdCardImg" alt="" />
              </Upload> -->

              <q-uploader
                ref="uploaderRef"
                field-name="file"
                :auto-upload="true"
                class="q-uploader"
                style="max-width: 300px"
                :url="BASE_URL + '/api/v1/singleImg'"
                accept=".jpg, image/*"
                :headers="uploadHeader"
                @uploaded="uploadFinish1"
                @uploading="onUploaded"
                @failed="onFailed"
              >
                <template v-slot:header="scope">
                  <q-btn
                    v-if="!store.useAuth.image1"
                    type="a"
                    icon="add_box"
                    @click="scope.pickFiles"
                    round
                    dense
                    flat
                  >
                    <q-uploader-add-trigger />
                    <img class="id-phone" :src="faceIdCardImg" alt="" />
                  </q-btn>
                </template>
                <template v-slot:list="scope">
                  <div class="upload-content">
                    <img
                      class="id-phone"
                      v-show="scope.files[0]?.__img.src || store.useAuth.image1"
                      :src="scope.files[0]?.__img.src ?? store.useAuth.image1"
                    />
                  </div>
                </template>
              </q-uploader>
            </template>
          </van-field>

          <van-field name="uploader">
            <template #input>
              <!-- <Upload capture="camera" @success="uploadSuccess2">
                <img class="id-phone" :src="store.useAuth.image2 || backIdCardImg" alt="" />
              </Upload> -->
              <q-uploader
                ref="uploaderRef"
                field-name="file"
                :auto-upload="true"
                class="q-uploader"
                style="max-width: 300px"
                :url="BASE_URL + '/api/v1/singleImg'"
                accept=".jpg, image/*"
                :headers="uploadHeader"
                @uploaded="uploadFinish2"
                @uploading="onUploaded"
                @failed="onFailed"
              >
                <template v-slot:header="scope">
                  <q-btn
                    v-if="!store.useAuth.image2"
                    type="a"
                    icon="add_box"
                    @click="scope.pickFiles"
                    round
                    dense
                    flat
                  >
                    <q-uploader-add-trigger />
                    <img class="id-phone" :src="backIdCardImg" alt="" />
                  </q-btn>
                </template>
                <template v-slot:list="scope">
                  <div class="upload-content">
                    <img
                      class="id-phone"
                      v-show="scope.files[0]?.__img.src || store.useAuth.image2"
                      :src="scope.files[0]?.__img.src ?? store.useAuth.image2"
                    />
                  </div>
                </template>
              </q-uploader>
            </template>
          </van-field>

          <van-field name="uploader">
            <template #input>
              <!-- <Upload capture="camera" @success="uploadSuccess3">
                <img class="id-phone" :src="store.useAuth.image3 || facePhotoCardImg" alt="" />
              </Upload> -->
              <q-uploader
                ref="uploaderRef"
                field-name="file"
                :auto-upload="true"
                class="q-uploader"
                style="max-width: 300px"
                :url="BASE_URL + '/api/v1/singleImg'"
                accept=".jpg, image/*"
                :headers="uploadHeader"
                @uploaded="uploadFinish3"
                @uploading="onUploaded"
                @failed="onFailed"
              >
                <template v-slot:header="scope">
                  <q-btn
                    v-if="!store.useAuth.image3"
                    type="a"
                    icon="add_box"
                    @click="scope.pickFiles"
                    round
                    dense
                    flat
                  >
                    <q-uploader-add-trigger />
                    <img class="id-phone" :src="facePhotoCardImg" alt="" />
                  </q-btn>
                </template>
                <template v-slot:list="scope">
                  <div class="upload-content">
                    <img
                      class="id-phone"
                      v-show="scope.files[0]?.__img.src || store.useAuth.image3"
                      :src="scope.files[0]?.__img.src ?? store.useAuth.image3"
                    />
                  </div>
                </template>
              </q-uploader>
            </template>
          </van-field>
        </div>

        <div>
          <p class="tips text-24 center">{{ $t('kyc_upload_tips') }}</p>
        </div>

        <q-btn
          :label="$t('submit')"
          type="submit"
          color="primary"
          :loading="store.loading"
          :disable="isDisabled"
        />
      </q-form>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import {
  useUser,
  useCustomRouter,
  useRegister,
  useLocalStorage,
} from 'src/hook';
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import Upload from 'src/components/Upload/Upload.vue';
import { BASE_URL } from 'src/boot/axios';
import { XA_TOKEN } from 'src/common';
import { onMounted } from 'vue';

const faceIdCardImg = require('./assets/face-id-card.png');
const backIdCardImg = require('./assets/back-id-card.png');
const facePhotoCardImg = require('./assets/face-photo.png');

const router = useCustomRouter();
const { store, userAuthentication, getUserInfo } = useUser();
const { registerDiskStore, getIdentityStatus } = useRegister();
const { localStore } = useLocalStorage();

const uploadHeader = computed(() => [
  { name: 'Authorization', value: `Bearer ${localStore.get(XA_TOKEN)}` },
]);
const uploadFinish1 = (data: any) => {
  const xhr = data.xhr;
  if (xhr.status === 200 && xhr.response) {
    const uploadResponse = JSON.parse(xhr.response);
    store.useAuth.image1 = BASE_URL + '/' + uploadResponse.data.path;
  }
};

const uploadFinish2 = (data: any) => {
  const xhr = data.xhr;
  if (xhr.status === 200 && xhr.response) {
    const uploadResponse = JSON.parse(xhr.response);
    store.useAuth.image2 = BASE_URL + '/' + uploadResponse.data.path;
  }
};

const uploadFinish3 = (data: any) => {
  const xhr = data.xhr;
  if (xhr.status === 200 && xhr.response) {
    const uploadResponse = JSON.parse(xhr.response);
    store.useAuth.image3 = BASE_URL + '/' + uploadResponse.data.path;
  }
};
const onUploaded = () => {
  console.log('onUploaded');
};
const onFailed = () => {
  console.log('onFailed');
};

// const uploadSuccess1 = (data: any) => {
//   store.useAuth.image1 = BASE_URL + '/' + data.data.path;
// };
// const uploadSuccess2 = (data: any) => {
//   store.useAuth.image2 = BASE_URL + '/' + data.data.path;
// };
// const uploadSuccess3 = (data: any) => {
//   store.useAuth.image3 = BASE_URL + '/' + data.data.path;
// };

const isDisabled = computed(() => {
  if (
    !store.useAuth.code ||
    !store.useAuth.name ||
    !store.useAuth.image1 ||
    !store.useAuth.image2 ||
    !store.useAuth.image3
  ) {
    return true;
  }

  return false;
});

const submit = async () => {
  try {
    await userAuthentication();
    await getUserInfo();
    await getIdentityStatus();
    router.back();
  } catch (error) {}
};

onMounted(() => {
  getIdentityStatus();
});
</script>

<style lang="scss" scoped>
.kyc {
  &-content {
    min-height: 100vh;
    background-color: #fff;
    padding: 30px 15px 0 15px;

    &-ing {
      flex-direction: column;

      > img {
        margin-bottom: 20px;
      }
    }

    > div {
      width: 100%;
      background-color: #fff;
      padding: 20px 16px;
    }

    &-item {
      > h2 {
        // font-family: inter-medium;
        font-size: 16px;
        font-weight: 500;
        color: #000;
        margin-bottom: 10px;
      }

      .id-phone {
        width: 255px;
        height: 160px;
      }

      :deep(.q-field__control) {
        height: 48px;
        font-size: 16px;
        border-radius: 15px;

        .q-field__marginal {
          height: 48px;

          .register-sms {
            font-size: 18px;
          }

          .line {
            display: inline-block;
            width: 1px;
            height: 60%;
            border-radius: 5px;
            background-color: #efefef;
            margin-left: 12px;
          }
        }
      }

      :deep(.van-field__control--custom) {
        justify-content: center;
      }

      .send {
        width: 80px;
        height: 32px;
        text-align: center;
        line-height: 32px;
        background-color: $primary;
        color: #fff;
        font-family: inter-medium;
        font-size: 13px;
        border-radius: 4px;
      }
    }

    :deep(.q-btn) {
      height: 48px;
      border-radius: 8px;
      font-family: inter-bold;
      font-size: 16px;
    }

    .tips {
      line-height: 1.5em;
    }
  }

  .q-uploader {
    width: 255px;
    height: 160px;

    :deep(.q-uploader) {
      position: relative;
    }

    :deep(.q-uploader__header) {
      background-color: transparent;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 2;
      text-align: center;
      width: 255px;
      height: 160px;

      .q-btn {
        width: 255px;
        height: 160px;
      }

      .id-phone {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 2;
      }
    }

    :deep(.q-uploader__list) {
      overflow: hidden;
      position: absolute;
      inset: 0;
      z-index: 1;
      padding: 0;
      // .q-uploader__file {
      //   width: 1.25rem;
      //   height: 1.25rem;
      //   min-width: 1.25rem;

      //   .q-uploader__file-header {
      //     justify-content: flex-end;
      //   }
      // }

      .q-uploader__file-status,
      .q-uploader__file-header-content {
        display: none;
      }
    }
  }
}
</style>
