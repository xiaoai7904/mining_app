<template>
  <div class="mine">
    <van-pull-refresh
      v-model="state.refreshLoading"
      @Refresh="refreshList"
      :loosing-text="$t('loosing_refresh')"
      :pulling-text="$t('pull_refresh')"
      :loading-text="$t('loading')"
    >
      <div class="mine-wrap">
        <div class="flex-start">
          <div class="avatar-wrap">
            <img src="~assets/logo.png" alt="" />
          </div>
          <div>
            <div class="text-32 email">{{ userInfo.userName }}</div>
            <div class="text-28 user-id">ID: {{ userInfo.id }}</div>
          </div>
        </div>
        <main class="mt-94">
          <section class="my-info">
            <div class="info-item" @click="gotoKyc">
              <div>
                <img
                  src="data:image/png;base64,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"
                  alt=""
                  class="w-44 mr-28"
                />
                <div class="text-#333">{{ $t('kyc_authentication') }}</div>
              </div>
              <div>
                <div class="text-28 text-gray">
                  {{
                    kycStatusText[registerDiskStore.identityStatus] ||
                    $t('user_unverified')
                  }}
                </div>
                <img src="~assets/icons/arrow.svg" alt="" class="icon-arrow" />
              </div>
            </div>
            <div
              class="info-item"
              style="position: relative"
              @click="gotoChangePassword"
            >
              <div>
                <img
                  src="data:image/png;base64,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"
                  alt=""
                  class="w-44 mr-28"
                />
                <div class="text-#333">{{ $t('user_change_password') }}</div>
              </div>
              <div>
                <img src="~assets/icons/arrow.svg" alt="" class="icon-arrow" />
              </div>
              <div
                class="bp-load-wrapper light"
                data-v-app=""
                style="border-radius: 0px; display: none"
              >
                <div class="bp-load-wrap light" style="--2218763b: 30px">
                  <div></div>
                  <div></div>
                </div>
              </div>
            </div>
          </section>
          <section class="my-info mt-48">
            <div class="info-item" @click="gotoInvite">
              <div>
                <img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAUQSURBVHic7VzLduMgDL24/a86i6T79uR74nxPjrtPsqjzYTWz8Du2QYAwOJ67mTlpYsNFQkJIEgiN+yUFAJRJ9a8QH90fZfWZxBmf3xnrO+XbCVI+kJQF9sfC9lGCbVBUNITJt1NLEAmiwOFr5/xumfyOPndYoGUIvF9SlElaSZcJaU8Q5c5FWnDNMwicZv9uQaRfAhtVcSFtAEcpvOWS9D0DIhPrwahwv6S4/fxW6sJFHgApH2zPUkHghGueUb7KS6Av4tggCvpXccItlzoieVSYXVUnwGGJ54yIw/vdCXQZ1CR6UtK4GQCcjEcfrUFTGJNZjPdgNwJ1Vo0yIPF3BsBHEBXWY6/HXI/XnkCmAQSH7Txql8qOwNuPuZHgPk1ww5jISp3NCLQyFpFJ3DPaOQHGQiHK3bvRD4zIi5i4viBIAKD51yOUSUon8JpnZPIkzvj8yqwG5QtcpPUhxAeNQPL+UEvdISKp6yIvKQtpT9ATaEKea7SEE56Ja6A+ylHJkzhHRd41zxY5Tkr5UEsglbxY3JMljpR9JKXCDyRJX0Rqy3EqAtCejCjHvcO3mJbA+yWFJAxm9eT1SOu7W5TnSZyBOSNSsa95dxkHeTanIp2PWkXO1b+v3bQxgVT2Y3BVjMkjOPcUf7cX2B0TqGM/FqNhRJ7BqYgiPL35DxWVIn2H7+Vv8p5hsueZLLjF/Id+IHHjDAqjU1G5M9IWi/l3bFIiy6Glz+epyFL7OglsMgPmEFr67hdiGN4TeTPz7wgcpFRMILThaGN2Knhy7BX7aG8PVFi00NJHCqU5kKcTHgUqAomXyMFAUV0XyWuOb1PQWHHaxXpI9aUsrquG7I/F9KW7KHRzrwhUrrDBbT43qJs7xwIfvnbdQohicOWqwHsdOFAMcKF8FBtwn4qqZxk9L9G6L01mwNJwDk8tA/0eGOOtGhDNmdxPehsHdNIXAXmA9lIpkAHRWd4Qfmk/rxpoFzBxcSK9ITbp619SCZza3EHoVDiEBY5R+uYW9Pbzm8SZSRoRNAsanxGJPagxgEwTpaEIsT/qzqVRQRTxSeD+WEwSFcrv0wiRWXrbUvj8znDNq/8L8RFdwlIDKR/vkPIBgXTmGzOfL4Bo9jo1B/Gp8MqQaIMFTXHgFkGY+38JVIEQqUq00RbSZc6LQufG7Y+NG6MKGmz5pKK/aKtD+prQ9Rb3QdZqzS2r8RzacBaguJVqsEE1Jl60dRKoC13FfnfMCW1IreOqI1DnDwqcNrMX6gK6Pa46ArVqjG3shRRN67l+T/mBuotkmb68FBpmaQ0J3LoUaqVvnOoxdmMoUviKBoWURjI2tNMZp5QEbtcmODGBkp07E9CddqQJSTUvpcqUphkzXso0gZS9ELLqEbN2UOYgMVsiMX+Uo0jh2vdDahG5VYLl/liQyrkM2iRFBZNSXgX0ZQtrLbhWgVrlRLgJpNV9mOTqxWydTeqJideo9MIZk9q0SHL3BvBUHmZWebRGEo2r2M22IrNLJfF3JucMEtvHeYNVKz5aYvngFxZDs8tfXlIirfKr7Yzg8s3HGreAm0yXhhPBmtByNHqwbUVs3Q34CY6a4V6+yl6OUO+x/cjHVG9plle5u1x89b8rqeuowNcYjbeA2qm95hLg7yjnpwL9mmfOTbdZ4a8Vn98S/uBq7b+H4bpawZPgYNlt3ub7BZNoTids0hmuG3D4HjCNdPbRui2NtD71lgbA3l/aEv8A55PlNzuLFskAAAAASUVORK5CYII="
                  alt=""
                  class="w-44 mr-28"
                />
                <div class="text-#333">{{ $t('user_infvite_friends') }}</div>
              </div>
              <div>
                <img src="~assets/icons/arrow.svg" alt="" class="icon-arrow" />
              </div>
            </div>
            <div class="info-item" @click="gotoTeam">
              <div>
                <img
                  src="data:image/png;base64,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"
                  alt=""
                  class="w-44 mr-28"
                />
                <div class="text-#333">{{ $t('user_my_team') }}</div>
              </div>
              <div>
                <img src="~assets/icons/arrow.svg" alt="" class="icon-arrow" />
              </div>
            </div>
            <div class="info-item" @click="gotoAgent">
              <div>
                <img
                  src="data:image/png;base64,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"
                  alt=""
                  class="w-44 mr-28"
                />
                <div class="text-#333">{{ $t('user_agent') }}</div>
              </div>
              <div>
                <img src="~assets/icons/arrow.svg" alt="" class="icon-arrow" />
              </div>
            </div>
          </section>
          <section class="my-info mt-48">
            <div class="info-item" @click="gotoLang">
              <div>
                <img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAATUSURBVHic7V1LcuowEGyJ3CtmGSoXCJW7GN+FIhegyBJzsFhvEYsIY3tGfxle7wKxLXfmp9HMRCAz3j9VBQBdhwoAlMKr/k6I62dt//PFvFZKtMe9aJMsdAIi9QM1YT8/qDVBAdAAwOkgdoHux0YSAiORNgql0AqBSyrpjErg+6eqUpBGoIkpmVEILIQ4E9FUPCiBBRI3RHBpDEbg24c6F0zcEMGI9Cbw/VNVXYdziMWkhpRY+zoa6XPxZqt2SyUPALoO581W7Xzu4SyB/YNrn4cXBGeVdpLAtw91RrnkNQ7X1K6SaC2BpTuL00EIwE1DlEL7/SXWNtdYEVg6ecAfgRq2RNqSyFbhzVbtSicPI+rb2za2WguBqjdRLLAIXLrDOB3ETkqsdVaHghCouDaRVOElkTdU3zFYvg/pnWclsM+iLII8MNXUUqVrnUmawiyBCwqSreI4GxIpDiYJ9I3QE8IpCLYhcc6pTNqMzVYp20WlgJneD5E05YZmU/vmUQJLcBxKoV2t0KTIKnNInIoP71S4BPIANN9fwjtTwsVqRauyEKjGHIpXNiYSoqbgx3Dci1ZKkLuPn597wbohsATpk5IX7IbGcS9aKtAek8KhBOZWXeQ85+Wo8lAKrwRSAeMzwEUKrwTqyoBnB0cKTVwJNEsqnhkcKTTV+ErgAlJVyUBJoanGEihq2+aSjg8OjhRqFBUH5gphXKDVWBOYfdsW4ow2JDhqDAAixcF4yn1tSFAJFSmxfqHCF10uBkcpdTnpKgX9u1dzv0PaQCFwsT2YGV7vcl0JoNbedajYTsSVxBxVo6HAcWokgeZNfCTxEaEUXqXtDsSWxEffY5MSOOY5bUgcy6E9EgTlqufOWrn5Q+3Jl2gPKX68COwfsEP+PGITqyqfjAWpPR9lwwpxLHXX4Rza3lL3UwptkL1wISRmsbfBkgklkJg6JScELpITbXNvWAKJIcF59+DprEcjkYKktisuqf5nIpGTTKhcbvwgJM46JSnRSk7s5BoeLJlEzjHHcS9+wxibUyhbLJlEAg3QqzA3fe2KhZLIEhq2F/aN8hdK4iT0vl4C9ofJvg8tHZT9M7m6SqDNYXLJCLTGWWExNx9WgfQScnu+a+R4XzN2vklVcUpdfc9vU9Re++QfOeszU3wv5herFRpq/9f/hVvbhaVELwTVZqtqgE8os8TlxtTdqDC3Ps6nloZbcxISPaH1ZqvU1NqZieG78uM7G8isjyM7eArGVG+wk+28I5BbmeRaDmJbwBgJNyQyuzNHi99HvTD3JW3aQjVsSsciowb4bbxT9nOUQO5LutrD7y/Bbj2NCYvRBZMCRZ24cUMOp96OQk70SMydTM4G0pzmkx5OQxtOB7HrF1eCXRwFxUHQBmXfUrYCJdKv4Rqwy6L0NnEy1qJQWIkvyyyxp3Y4TOxwtYsltNmy155i7IkVkbkJtDVDqQbvsOf35SQw+uAdDU9jPyuRuQh0dYA5h4/9HsoMqqoyEejco+w1PzBk2OHbDeABrwbv/wMYPWsKg40ALTAInkTI3pXgU3xLJjJGx1SUMcjGTqQIImO2mkUdxJ1bGlP06CUbBd91qJTCa4pR8DohvPhR8FMIreKpSTORhUATWjrNz3RR5/DfYfSfXYC/zE3uFtp/jCHXyahEYekAAAAASUVORK5CYII="
                  alt=""
                  class="w-44 mr-28"
                />
                <div class="text-#333">{{ $t('user_lange_setting') }}</div>
              </div>
              <div>
                <img src="~assets/icons/arrow.svg" alt="" class="icon-arrow" />
              </div>
            </div>
            <div class="info-item" @click="gotoAbout">
              <div>
                <img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARlSURBVHic7Z1LduowDIZ/ud0KnOyiYR7YUmFLtHPSXfTQtTS6A+LckMaxnfghHt+Ql82PbMuSZQgZKSouAaBRKAGAGW/6OUL7GFADABG+9HOquTz2/Ul1mp6aoZSNacF+Ce9aoMUQDgBwPtI+yOd5Nx+ZouLyl/DeNlZGbSyDmNEE1MJFF80E4ZBCyOACZhduSGQhgwkoTrghkYQMIuBqyyexwg0JLOQiAcVbnYmAIs4WsKi4bAinEJ3IAQP1zwdtln7OLAHXO96DL67JraMYmyUOufJ9wz2JBwAN4bTe8X7u+70s8N7Eu2LmvOgs4F2L1zJnODsJ+AjiaXxFtM6BjyQecAl0+LzeaoHrLfP87twmPi7OpAWutnyzft4SCChdV2ajBUobujqwCiQIi7W4zIevxmekiGdwL1L8wO18WE+9ZnQIL3EsgzLhm52PtNcB1HjNo9RRdBN/BBQzdB0cW50biYltVfbeykkiRVLJtqBcLSJirA/A+YPsLlbC/pr6c22BQsSTiMkKOwFtk2VqbP1JPVr6Oes+nYA6uS2FhnAyiZhjqjGtyJ0fyIy3pFl2BxrCabXluv8YASUEbS47AaXmNST1a8yxVoAgx1k4Y8NYAeYJ8okdBcgZJgzUirEB4RB7mzaX4c7ktai4bHL1pg/h8PN/61YDwHrH4nzTobEpEe6LYd97PtKeLdGQ3IjfC7+wvKHcX0jyC2iJuogYIROo5wq8jOwWOGV9kqJDffqjQmV1YYS6Kj5ktcBbtD7geuORT0CL9Umem69KLnL5WTbrk7I7spHHAu9g7tNkETDG3MdAneqH6WcDVX88JyHwl9QBiJ8P2uTY+plPJkRiyvqKisvGw/rGDgER4Qscd/7sp1NViuR0h8X6fLZtoQ6JLyX7TkRTVFw6z32Eg1G8xL6jSlkyGiRoMBF8SJKaGIyiS0g/xcRrWzxcLMcmXoadiwLSxNyWzrWKsZEg3rAPr8BlVVlv4yZb504VtsUiqeWNjKJuEckdOh+23/fvTO+REHDoDiPErn1zOW2lQ+Uu1ppDvLHvkNyRnsJ1mK+2fIrtLA8xjdBuCH9/Uh1zGIc4/VVUXOaqTTZtea8c6Zir8dLk0HrH+4aQp7B7wn26EjCqFTLe51ihtrrci4WJ0Yk9VnWSz/5VTDW8Je06LmDsFY5wGN4+1L+Up+1YGa19D2zeg7lS6QFr5P7gUmphfIKRPVSUG5cCbKOA35+ULEQuEsfvbt0d3NSdMKHwKP93Olf+UCJ63p3gFJGWeMQsBgzUvhdPOFc23PpFOy64BDyGOOdE7nlR6c5mz8BbcQkxuJAsze55Z+XOR9orxiZ3ADYIU9k9549YwE1bY6Ab3BaXx92iiEsvHOsTpL6wy8cKF5KB+oVxCJkLD1qgKdUaYwiniVLhKkXImMJpopYI5xIyhXCaJDXWRcVlo1C2Rd1ljDZSitYnS5F6qEUnl2h9xFT5D/+YAGivISB89c/VSPgDgidP5PAPL1I9AhKqHakAAAAASUVORK5CYII="
                  alt=""
                  class="w-44 mr-28"
                />
                <div class="text-#333">{{ $t('user_about_us') }}</div>
              </div>
              <div>
                <img src="~assets/icons/arrow.svg" alt="" class="icon-arrow" />
              </div>
            </div>
          </section>
          <button class="quit-btn" @click="logoutClick">
            {{ $t('logout') }}
          </button>
        </main>
      </div>
    </van-pull-refresh>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { RouterNameEnum } from 'src/common';
import {
  useCustomRouter,
  useUser,
  useRegister,
  useLogin,
  useNotify,
} from 'src/hook';
import { onBeforeMount, reactive } from 'vue';

const { t } = useI18n();
const router = useCustomRouter();
const { userInfo, getUserInfo } = useUser();
const { registerDiskStore, getIdentityStatus } = useRegister();
const { showComfirmDialog } = useNotify();
const { logout } = useLogin();

const state = reactive({
  refreshLoading: false,
});

const refreshList = async () => {
  try {
    state.refreshLoading = true;
    getUserInfo();
    getIdentityStatus();
  } catch (error) {
  } finally {
    state.refreshLoading = false;
  }
};

const gotoKyc = () => {
  if (registerDiskStore.identityStatus === 1) return;
  router.push({ name: RouterNameEnum.KYC });
};

const gotoTeam = () => {
  router.push({ name: RouterNameEnum.TEAM });
};

const gotoAbout = () => {
  router.push({ name: RouterNameEnum.ABOUT });
};

const gotoInvite = () => {
  router.push({ name: RouterNameEnum.SHARE });
};

const gotoAgent = () => {
  router.push({ name: RouterNameEnum.AGENT });
};

const gotoChangePassword = () => {
  router.push({ name: RouterNameEnum.CHANGEPASSWORD });
};

const gotoLang = () => {
  router.push({ name: RouterNameEnum.CHANGELANG });
};

const logoutClick = () => {
  showComfirmDialog({
    title: t('info'),
    content: t('logout_tips'),
    confirm() {
      logout();
    },
  });
};

const kycStatusText: Record<number, string> = {
  0: t('user_unverified'),
  1: t('user_verified'),
  2: t('user_unverified'),
};

onBeforeMount(() => {
  getUserInfo();
  getIdentityStatus();
});
</script>
<style scoped lang="scss">
.mine {
  padding: 45px 23px 65px 23px;

  .avatar-wrap {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    overflow: hidden;
    margin-right: 16px;

    > img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .user-id {
    color: rgba(126, 126, 126, 1);
    margin-top: 5px;
  }

  .my-info {
    background-color: #fff;
    border-radius: 10px;

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 24px;
      font-size: 16px;
      height: 50px;

      > div {
        display: flex;
        align-items: center;
      }
    }

    .icon-arrow {
      width: 16px;
      transform: rotate(-90deg);
      margin-left: 5px;
    }

    .text-gray {
      color: rgba(156, 163, 175, 1);
    }
  }

  .quit-btn {
    width: 100%;
    height: 44px;
    border-radius: 20px;
    background: linear-gradient(
      180deg,
      rgb(152, 170, 250) 0%,
      rgb(110, 132, 243) 100%
    );
    font-size: 17px;
    margin-top: 54px;
    color: #fff;
    border: none;
    outline: none;
  }
}
</style>
