<template>
  <div class="kyc">
    <MainHeader :title="$t('kyc_authentication')" />
    <div class="kyc-content">
      <q-form ref="myForm" @submit="onSubmit" class="q-gutter-y-md column">

        <div class="kyc-content-item">
          <h2>Name</h2>
          <q-input placeholder="Please enter real name" v-model="kycStore.name" outlined lazy-rules
            :rules="[(val) => (val && val.length > 0) || 'Please enter real name']" />
        </div>

        <div class="kyc-content-item">
          <h2>ID Number</h2>
          <q-input placeholder="Please enter ID Number" v-model="kycStore.name" outlined lazy-rules
            :rules="[(val) => (val && val.length > 0) || 'Please enter ID Number']" />
        </div>

        <div class="kyc-content-item">
          <van-field name="uploader">
            <template #input>
              <van-uploader>
                <img class="id-phone" :src="faceIdCardImg" alt="" />
              </van-uploader>
            </template>
          </van-field>

          <van-field name="uploader">
            <template #input>
              <van-uploader>
                <img class="id-phone" :src="backIdCardImg" alt="" />
              </van-uploader>
            </template>
          </van-field>

          <van-field name="uploader">
            <template #input>
              <van-uploader>
                <img class="id-phone" :src="facePhotoCardImg" alt="" />
              </van-uploader>
            </template>
          </van-field>
        </div>

        <div>
          <p class="tips text-24 center">Only supports uploading jpg, jpeg, png format images, image size within 10M</p>
        </div>

        <q-btn label="提 交" type="submit" color="primary" />
      </q-form>

    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue';
import MainHeader from 'src/layouts/Header/MainHeader.vue';

const faceIdCardImg = require('./assets/face-id-card.png')
const backIdCardImg = require('./assets/back-id-card.png')
const facePhotoCardImg = require('./assets/face-photo.png')

const kycStore = reactive({
  name: '',
  idNumber: ''
})
const onSubmit = () => {
  console.log('fail')
}

</script>


<style lang="scss" scoped>
.kyc {
  &-content {
    background-color: #fff;
    padding: 30px 15px 0 15px;

    >div {
      width: 100%;
      background-color: #fff;
      padding: 20px 16px;
    }

    &-item {
      >h2 {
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
            background-color: #EFEFEF;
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