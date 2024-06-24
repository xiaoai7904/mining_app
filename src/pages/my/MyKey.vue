<template>
  <div class="kyc">
    <MainHeader :title="$t('kyc_authentication')" />
    <div class="kyc-content">
      <q-form ref="myForm" @submit="submit" class="q-gutter-y-md column">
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
              <Upload capture="camera" @success="uploadSuccess1">
                <img
                  class="id-phone"
                  :src="store.useAuth.image1 || faceIdCardImg"
                  alt=""
                />
              </Upload>
            </template>
          </van-field>

          <van-field name="uploader">
            <template #input>
              <Upload capture="camera" @success="uploadSuccess2">
                <img
                  class="id-phone"
                  :src="store.useAuth.image2 || backIdCardImg"
                  alt=""
                />
              </Upload>
            </template>
          </van-field>

          <van-field name="uploader">
            <template #input>
              <Upload capture="camera" @success="uploadSuccess3">
                <img
                  class="id-phone"
                  :src="store.useAuth.image3 || facePhotoCardImg"
                  alt=""
                />
              </Upload>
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
import { useUser, useCustomRouter } from 'src/hook';
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import Upload from 'src/components/Upload/Upload.vue';
import { BASE_URL } from 'src/boot/axios';

const faceIdCardImg = require('./assets/face-id-card.png');
const backIdCardImg = require('./assets/back-id-card.png');
const facePhotoCardImg = require('./assets/face-photo.png');

const router = useCustomRouter();
const { store, userAuthentication, getUserInfo } = useUser();

const uploadSuccess1 = (data: any) => {
  store.useAuth.image1 = BASE_URL + '/' + data.data.path;
};
const uploadSuccess2 = (data: any) => {
  store.useAuth.image2 = BASE_URL + '/' + data.data.path;
};
const uploadSuccess3 = (data: any) => {
  store.useAuth.image3 = BASE_URL + '/' + data.data.path;
};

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
    router.back();
  } catch (error) {}
};
</script>

<style lang="scss" scoped>
.kyc {
  &-content {
    min-height: 100vh;
    background-color: #fff;
    padding: 30px 15px 0 15px;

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
}
</style>
