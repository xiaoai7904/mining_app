<template>
  <div class="home">
    <van-pull-refresh
      v-model="state.refreshLoading"
      @Refresh="refreshList"
      :loosing-text="$t('loosing_refresh')"
      :pulling-text="$t('pull_refresh')"
      :loading-text="$t('loading')"
    >
      <div class="home-message">
        <van-notice-bar scrollable :text="hotText" />
      </div>
      <div class="home-record flex-end" @click="gotoPoolDetails">
        <img
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKlSURBVHic7Z3dcdwwDITXmfRlupRUYqSTdCK7k3TiPESXH88QokSQS4r7zWB055NO4K4k0MTDAUIIQeOp4ti0b18/vV+FNwDv+2vrfXID8KH4L6xCz1NsHQYza9h1Wcsw8gBniO2quEfYAIObJaxU1DNF+OPEvgJ4we9C7fKl8MvM+ez7frKnxeJlH3sXDJW32o3ZUFELSu+A58zf3wqPvzNVd0FpDcg9/2v+kbsTl/UpvQNEI2QAGRlARgaQkQFkZAAZGUBGBpCRAWRkABkZQKaXAQZ+k6RZU6UHuSRLMOf40cNa69NjNXT2TlrNGLUaOjo9DOjWtmvAMLnX1ABgzjpgJ8Y3dA1YAdWAWZEBZGQAGRlARgaQkQFkZAAZGUBGBpCRAWRkABkZQEYGkJEBZNSUj+kHNKemIWPO8aOHtdZHTflj1JS/M2rK+wyTe00NAOasA3ZifEPXgBVQDZgVGUBGBpCRAWRkABkZQEYGkJEBZGQAGRlARgaQ+cpOYBDSvn399H4YaldDR8bQbkU1jLsasKHtknYYzH6ABeQfndNUBtjJpHuYEJHTUfyITLjGgOGupsCccrEF53srA8w5h2HAGRBwr0dQLp/Ic4RTe1Wa8x09xQfyM58UfJ4iVmzKDzUWLUWQ0VLEeRL+Pq6s10l7TA17ETmhCJ9u5pABlb+UkUM1oIwNjWZJMsAn4Vj8d+ezMFZ8BCVnX9WACkrGYs5+3cWHk8SMHI3FnH1oyxarGGDO5zTx4SQzI94jZUjx4SSXWAlVcCRyLhIh1z/kDOhaiII4K/yGAS60BP+2TKS8rnBW/CFIuH7rzhrDiP/AwBelV1iIYg3YwBdnWfEfGPgiLSv+AwNfrOhIgfoUU9sHtX37jLlmQv/yE8A36MephRDr8QsL2o7BUGm9zQAAAABJRU5ErkJggg=="
          alt=""
        />
      </div>

      <div class="home-circle">
        <div class="circle-wrap" @click="stopMiningEvent">
          <button
            v-show="!isMining"
            class="deposit-btn"
            @click="startMiningEvent"
          >
            Start mining
            <div
              v-show="miningStroe.miningLoading"
              class="bp-load-wrapper light border-radius-50"
            >
              <div class="bp-load-wrap light">
                <div></div>
                <div></div>
              </div>
            </div>
          </button>
          <div class="circle-content">
            <img src="~assets/bg-ring.png" alt="" class="bg-ring" />
            <img
              v-show="isMining"
              src="~assets/face-ring.png"
              alt=""
              class="w-full transform scale-[0.75]"
            />
          </div>

          <div class="shadow-ring"></div>

          <div :class="isMining ? 'ring-wrap doing' : 'ring-wrap'">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              width="207"
              height="212.99996948242188"
              viewBox="0 0 207 212.99996948242188"
              fill="none"
            >
              <path
                stroke="url(#linear_border_56_1_0)"
                stroke-width="11px"
                stroke-linecap="round"
                d="M106.5 207C50.9954 207 6 162.005 6 106.5C6 50.9954 50.9954 6 106.5 6"
              ></path>
              <defs>
                <linearGradient
                  id="linear_border_56_1_0"
                  x1="34.5087890625"
                  y1="186.5080223083496"
                  x2="53.005859375"
                  y2="15.006790161132812"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stop-color="#E359FF" stop-opacity="0"></stop>
                  <stop offset="1" stop-color="#4A5AFF"></stop>
                </linearGradient>
              </defs>
            </svg>
            <div class="dot"></div>
          </div>
        </div>
      </div>

      <div class="home-pool">
        <div class="pool-info-wrap">
          <div class="font-bold mb-16">{{ miningStroe.info?.mining }}</div>
          <div class="text">My pool</div>
          <section class="pool-info-content">
            <div class="pool-info-item">
              <img
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAMZSURBVHic7ZpZkuMgDIb/WQ7SN4n6JnMTa05mcpOek2QeYtqEsEss6eqvinJihJCEDHgBvhkKA9iPo4UC54bxs7N+8v5fAues3KWzLUF6BoABbIL2Q7KiVwB2yJy3bJh0aUjYAdycwrinOHnnLO750LnbofMlYDwaHivstKGGNkvCKHOkNQBLB4FR7oQkADeEV5Fmei+DPdCYXD/RCABD2agMBMUs+K2lqJINso3PBsBoGPJDQcctL9IFDdtfcg6wkIYSaQBYw4iZ/GpsRwD+4H4dvynZUssbgH/H8WN054y6tbt3aeaV5wAVJDMpOUe7LP2VmVPUp+3rinMpNEHpAew47/5G3LERzq309HsDawRwBmIE7i22+N5AOgf0TvkURkOJJAAGk57jeRhJY2kAgHnXIWNuBn7CUFiPK1jy4QhjbABYS5nWRsgcR1LSV9rfUozYCxCUH4tpboWNoq4YNLCvaggdHlp67Fhs8vPpeRkwFpz9fRj9smB55y325oiU9BHG3muoYIPAQj2EF3s36MI4g8DC9i8L43Hryg1tvgSM59fdjHuKMx4frAx1XOXlQgWE83MYcs6b43jFFxp1TWi2ATUQ8kuhK5NLeS6Umw7h+fOY2PIVerZfKstaBmtBeHY89dKCKmQ5IrfMvoBR/0UHReQ4oD+ld3oQUqOeM5QDciUyywSh1PlYFsCr50z9UkGodT5mZCoAXKiTlHwqpsSwkiygRF1JP+zJU0CHOjmjarLA15WqiwWSEM7GHZ2WSonztlg44Viozh/5lEwsS0SUdFhSrFGpkdVwXj0IGs67RsUukZRz1plY29wl00zKqJElZQsQ32AlA1DyXuBSINMbk6izL0gpUr9JO5898u4oh1IdSGfpnnIulwGUqZ+NHf3UKF9TCnLfClONNZ0h3B2m47/BeWm8e7IbCm2f9bF0C4THuYAQH11yfrOk09TystpKECoi51cMgHWoJAhi51cMgOsYRQKxQ3HuinUyu9gguHY2OV3zXsB2emntrAPvEH4sIX0xQt7RconIlWAC565eXUjmmxb+A8AQL8FrEtMPAAAAAElFTkSuQmCC"
                alt=""
                class="w-32 mr-10"
              />
              <div>
                <div class="text-28">My miners</div>
                <div class="text-32 font-bold">
                  {{ miningStroe.info?.miningHour }}/P
                </div>
              </div>
            </div>
            <div class="pool-info-item">
              <img
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALaSURBVHic7VtLdoMwDByT3it0GR53SnKnPrIsPVhQFwnvEdd/SzaUzKoNxEiDJY1sB9g5lOti19GlkB2iaBqMX19qNF37sH2p76mdJpzFrCqL0XahKWhENdjePuAgwPWl/wRrCAAAEUal0M7/D4Ny5oy1oOuI5r+J7NMf8ISAUvjRBr7kGFYCuo26Dzq8b/R0ou/lLABwHQZ1sdxeFU/nXxK3b9Z6CXhWg2/DpSvwKDHhJsrgfsdZe0kzvC8rKKZNzG4AQTM1OKltjITgMI3O6mslggjj4YBrbPlOLmvLUgPgWjoX6HGfWqKdOiAGpYVT11ELGBNfFHYhhV14E1DbgNpgIYAIR45xaiCZAF+TIY0l6Tm2sMwAiwwVxfKZvobHhWQCDodHLzCj76m13MoOzq6ULQlaGiYpvCjRHBGWTMBT+LzMgtOJxEkwvP1o+btE9gpPyfWClH7fh+wQ0HMBgLPEypGlCdOfHY1sAkyhAGYSbM5zzDS2RU4pIyWdBxgJAPiNlXYeYCYA4DO6hPOAAAGA2fimwWdoubIsxIpUF7GNDhMJMZq9VGkV3ekxaIQkSO5Iia4HcDgv3XUWC4GM6Q9sLQS2lATZQ8BWvmIalhLqcsZbCHENtGspLG3kqpuhUpI1N7HawJEExZ0HgOeYL4nxfs/fpM0iwLQ8JXl6ZBjUZaknlEKbWxmSQ8BUq0sdotJ2prNCIXkGTNNftZY6ViyaBp9sY3ENVPLglP62c3JBztYYy9ZUxvNZnplMANfWFAdyus7Nbo9zkb5ZArjwJqC2AbXBckqMCMeS2+MAME0840Qrt76n1nE2tzaipfj7qGzITRtzfgbPYWmb8/PZ3CTTGLHoSf7YGNIkhRBA2keb+cEEEcbbTTkbJ2cZLN3v50JfNAlZL3ASoB+AXLPzM3QbfYc4nTpAL3WGcFg9fOV6F0rQJdKsBJRWdrXgk8LVyxwH9vIr2CT8Am2BgYpl4Q8tAAAAAElFTkSuQmCC"
                alt=""
                class="w-32 mr-10"
              />
              <div class="text-#4A4AFFFF">
                <div class="text-28">Countdown</div>
                <div class="text-32 font-bold ml-[-15rem]">
                  <van-count-down :time="time" @finish="end" />
                </div>
              </div>
            </div>
            <div class="pool-info-item">
              <img
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJpSURBVHic7ZrrjdwwDIQnSCWpJExlmU5SijeVJT/OwhnakfWiZMfRBxi3sCRyhpa4PmCBxWKxWCz+W75eLSDCAPwC8G3//LpQy1QMwB9xbfvYozFo88fLLtI2hQ35Ajy6CGrbU9x/ZBEM7yYDFGOPK4Lh3SAP4xTjjyuCMsjDOBNzbKLGoRhWEYoMlsz5pyH0N0JuzmOKoN4HKOZRzLtVEQwfZo6GCG0mkHoZSsHEfGuX7UPurY4VayyTi43rhmAJMbnX2lbzAXaud8ESInJXr/kAneI0YYnk2z5mJwI9RadytMYrwhJJ46+unMhasYbPf5iYiZ/S0o2JZCUJlcha82eNVcUvjV2MElFTbTasOcsbFyHuLccxF3rMBwx1T8YSeZVRJu67oDr3sHO2YyJnzUUvIRTBrzIfmmBJAVxQya40f6Zr2tM3r+ACE/lSRVfaNk99KgG9gidobbQ2QgyFGI9YrMg3+rid4vX0KWIpTMwbfeSSKDEtUMQ5i1U7fxixkJatGMco3Ulq3fSjEIuoFRCvrz1Gar1VaugiFsCOta09ZMOFuyBOzsJ1hI954L0PTS0AG5LHazzeHS5rhkRdAeL5HuZrNbhiKK8+xdxe8xgQr1uAFc7zEBv3oEsKUNqFH2ke0MfAxDzis0DszKnMT21+MTPfyFLmbWDOLMSc7XhL84ERTe7Irc0DZb/kaI17e/MBwrcIqXi3NB8g0qKJfDEM5099w0TzXxrXEcDPzJwXgN/75++H+5ZZ86NR03SI9E5ouThTvCdEn/GpW34kRPkPnzfcxHhrD8hh0OZe0d/FYrFYLBbX8Re1n7/fcfN2EAAAAABJRU5ErkJggg=="
                alt=""
                class="w-32 mr-10"
              />
              <div>
                <div class="text-28">My output</div>
                <div class="text-32 font-bold">
                  {{ miningStroe.info?.output }}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div class="home-chart mt-106">
        <div
          v-for="(item, index) in commonStroe.threePartyConfigList"
          :key="index"
          class="community-item-wrap mt-26"
          style="position: relative"
          @click="openWindow(item)"
        >
          <div class="flex-center">
            <img :src="iconMap[item.code]" alt="" class="w-64 mr-42" />
            <div>
              <div class="text-28">
                <span class="font-bold">Follow</span
                ><span>&nbsp;{{ item.code }}</span>
              </div>
              <!-- <div class="text-24 text">Gift10000DD</div> -->
            </div>
          </div>
          <img
            src="~assets/icons/arrow.svg"
            alt=""
            class="w-28 transform rotate-90deg"
          />
        </div>
      </div>
    </van-pull-refresh>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import {
  useCustomRouter,
  useInfoMessage,
  useCommon,
  useMining,
  useRegister,
  useNotify,
  useInAppBrowser,
} from 'src/hook';
import { RouterNameEnum, Utils, dayjs } from 'src/common';
import { reactive, computed, onBeforeMount } from 'vue';

const iconMap: Record<string, string> = {
  telegram:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA6iSURBVHic7Z17cFNVHsd/J71NUkJoIU1T24AD0vLoFoQ+KIILji3iLgtIYdhxHMdhdVp1x/HBIqjs7CxqFREdZxU7OqzjuO4ipSLqLgtlAYVt6YOHpYAt4i5Na9M0hRJKHk372z/ay4Y0SfO4956T9H7+sknuOV/5fe/vPO455xKIQRBxelmddbU+gUtrMDtymqyuyfEKUHIKEh9HgFMQElf9kz3O+7p5qWpXP4LbPYB9s/Xqdrt7wGZzDVzNSlZ+uylPV0EIuUDj/0dMCG0BkYKIU94+deXRXd/bHtZwRHvK4hwnZn1z9KprmeOV33f09psql6etJ4RcErM+sYk6AyCi4pVa68Y2m3vlDz19WfVmxxiaenIN6ht3JMY3pWu5vS/m614jhAzQ1BMqUWOAslrr5q8uXX/yfLfLQFtLIB6aMa7xNg23e1O+bgttLcHAtAEeO9ixjgA82mrryznR4VDS1hMqqzO01eWFhhJCSCNtLf5g0gB/rOnaeOjyjfWNXU4dbS1CsC4rseWs1Vm/f9XEB2lr8YYpA7xeZ/3Dgf/0PiN2R44WpbOS2pq6nDVfrDSupq2FhwkDvHyi64V/Xb6x4bTFmUhbixSUzkpqO21xHvv7A8Zf09ZC1QBPHOp47GyX69WzVmcyTR20WJeV2PLGz/UPEUJqaWmgYgBEjHvsoPlo5UXbAhr1s8ZQZ3ExIcQldd2SG+DlE10vfGOyv1RvdiRIXTfL5BrU9ngF+fLrB4xrpaxXUgOUVnWc+KzZli9lndHG2kxt3Xv3GgqkmlCSxABPHTaXnrO63jjZ6RgrRX3RztwU9fWDxcYlhJBqsesS3QB/On1l2+//3fWc2PXEIoWTNF9/tixtmZh1iGqAkoMd1btbbAVi1hHrrMnQ1pQXpc4Xq3yFGIUiovKZI53n5OBHzu4WW8GzRzrPI6JKjPI5oQtExLR7K1rPjZZJHSn46FzPdFUcuYiI8wgh7UKWLWgTgIiZS/aYTjZ0OjRCliszSE6KuvdAsXEuIaRZqDIFawIQcebSStMZOfji0dDp0CytNJ1BxJlClSlIBkDEzKWVpjN1ZodaiPJkApNnUDv2rzLOFiITRGwARExbssfULN/50jLUHGRG2ieIqAlAROULx7pq5OBLT0OnQ1NY0Rrx6CAiAzx71HK6vPHqxEjKkAmfUxbnuOeOWk5HUkbYTYA8ycMOkUwWhZUB1nzZ9qUcfHbY3WIrePf0le3hXBtyBkDEfN2OiyfCqUxGXB7JSvzt9kUp74ZyTcgZoGiP6VCo18hIw3cW52uIGFJMQ/pxaVXHCfmRLruc7HSMfeKQuSaUa4I2wP2Vpr/KiznYZ1ezLa+s1ro52N8HZQBEjOtHXB6+LBkpOdx6YxMiBrWRJigDPHbQfJT2HjyZ4Kk3OxJKqsxHgvntiAZAxLny6t3oo6LFNv+pw+bSkX43ogHWH7V8KowkGak5Y3G+PNJvAhpgaWXrp38+1zNNOEkyUtLY5dSN1CEMaIA5evVCYSXJSE3Vf3vXB/rerwGW7zXtlh/0RD+nLM5x2+qtfs8q8GuALJ1KnuuPEf7xY+9T/r7zaYD79rT+pbzxqlE8STJScsriHLelpmuTr+98GiA7WZUnrqTRyYK0BNiQOwE25E6QvO6qyzd8bs4Z9jQQEbN1Oy5+J76k0cGCtAR4Pm8CLEgbvhd2+RdtcLzdLpmW4gztbz4oSt3p+dmwDFBSZS6XTFGMsiAtARakJcC+Femwb0W6z+ADADyfJ20mIACPen82bGNIRYtNtG1IsU6gu93f76Wk1daX4/3ZLRkglKdIMoPwd7r18akB73ZfSJn+AQBOdDiU3jG+JQP81OteI6miKIUPcih3Oyt8den6kwBwc17gpgEQUaHbcTGbiqooIdQUPxLH2qTNAAAA57tdBkRU8AdQ3DTAK7XWjZKriQKEDjoLDMX6VQAPA7TZ3CupKWIMqVK81H0AnqFY32qAH3r6sqioYQip73ZaBvCMNQcweOS6bsfFUbniR6igH2+3Mz0C8KTe7BiDiFMIIZc4AIBV+9q3UVNDASFT/PF2O7xe1w3H2+2wIXdC0JM7NDqAnrx96sqjAPACBwCQqokbFQ9+hEzxnoEHgJCCzwK7vrc9DLwBmq+4YnbVjxjt+ut13bC1vvvm3+EE3/N6Gmg4ogUY6gPE4uncYgTe+64HiL47n4ePOYeI03U7LtLWIwhi9uK973oACHnq17MsFkDE6VxZnZWZs+vDQeyh2/F2Oyz/ok3SOqWirM66mmvqct1NW0g4SBF473TP17tvRXrEZbOAPoFL47RKRRJtIcEi1Z3nK93z9UcafAB2DNBgduRwCZxCS1tIIKRMt/7uegDhOnusBB8AoMnqmsydsTjSaAvxBSuBBxC2p097AsiTeAUoOU5B4mkL4aHRufKX7nmidZgXDJyCxHNxRPjzgkOBVo96pLseIPxhXiBoTwB5EkeA42i9kJHmUCqY1bhiBJ81FITESX730/yH9TWm90bsySSWqP7JLp0BaLalwaR7AOGGedGEZAagFfyROnk8UhiUpSEgjyQGoJHyg73rAaTLTiwaQDH/toR+sSvhgyEFfDsf7Lar0Rx8AABuALEfAOLErmhr/WAq5jdGivGPHmy655GyX8LSBBDPvFS1i+tHcAOAZENBPkBb67tv7qFbmJ4QUTMRSrrnGQ3DvJHoR3Bz7gHsoyXgeLsdjrfbYWv94N8bcieEbIZQd9jSnHhiDfcA9nF9AyD5C4v9MdhMDP73SE1FqOkegO4wj0UDzNar27ksnfLHJqtTT1uMN55NhacZwkn3AHLwfWF3D9i4HIO6gfUzgD3NEA60H+iw2AEEALC5Bq4qLHa3oC8iZA3awWeZrGTlt2RoUeh52mLEgJXgs7ro1vr41BkKQsgF2kLEYN+KdCaCzzKEkAsKAIA5etU12mKEZEMuOyt2WXsCyMPHXAEA0OtGG105wrIwnY3gs0zmeOX3AEMGWDtN+zFdOcLCyt0PwO4QsKO33wQwZICn54z/kK6c2IVVA1QuT1sPMGQAQsilXIP6Bl1JsQerwc81qG8QQi4BeBwTd0difBM9ScLBUvpndQLIM9Y3DZCu5fbSkSMjNZ6xvmmAF/N1r9GRQw+xUzRLS8A98Yz1TQMQQgZmTFCa6UgSjmCbAH7VEKvjdLF4aMa4Rv6MQACvo2KXTRkb0ntnoxXPNQRb67tFMQGrHcDbNNxuz79vMcCmfN2WealqZtYHCA2/XtA7OFvru0G346KgRmC1A7gpX3fL62OGHRc/URvfIJ0c6fAXfE+EzAYsZoDVGdpq78+GGQABYm5SKJgdQTxb67sFeZEDiwYoLzSUeH82zAAfFKXuzE5WWaWRJDzezwFCCb73NeFmAxaDvy4rsYUQ0uj9uc93BhVOGvOm+JLEJ5zgexJuk8Bi+3/W6qz39blPA2wuSC6L9kfEkQafR4wOotSUzkpq279q4oO+vvP73sD7J2veEU+SeBxr+//OICEJJRuw1gQ0dTlr/H037K1hnty7+3JPLB4iGQkjrS4WKvMIRemspLZXF+r9HgUc8N3BhbdrRtUh0sFwvN0esElgrf0/bXEeC/R9wAwAALDos8tdjV1OnXCSYgfv/QrH2uxMzf+vy0ps2bYoJTPQb0Y0wFOHzaWfnL+2QzhZMlJhfXzqPEJIbaDfBGwCAADeucfwvq8ZJBm2WZ2hrR4p+ABBZAAAAERU3ldpulpvdrCz2kLGL7kGtf2fq4xJhJARn+uMmAEAAAghrnsmjimLXJqMFMQryJfBBB8gyAzA83hVR+2uZpv8ZnGGWZuprdtRmBr0Xs+QDICIiqI9pp6TnY6xoUuTEZu5KerrB4uNiZ4LPkYiqCaAhxAyMEuvkl8wySgHi41LQgk+QIgGAADYvijl3S13Jb8V6nUy4lI4SfM1ISTk0VpITYAnJQc7qne32ArCvV5GONZkaGvKi1Lnh3Nt2AYAAHj2SOf5j871TI+kDJnIeGRm4oXti1NmhHt9RAZARFVhRWun/MCIDiXZSaZXFyZPJYQ4wy0jIgMAACBi2pI9puaGTocm0rJkgicnRd17oNiYSQiJ6ISXkDuB3hBC2g8UG+fmGdSOSMuSCY48g9pxoNg4N9LgAwhgAAAAQkjz/lXGHNkE4pNnUDv2rzLmEEKahSgv4ibAE0TMXLLHdFJuDsRhKO3PFSr4AAJlAB5CSPOBYmNmSXaSSchyZQaPdBlq8wULPoAIx8UTQtoRcaqzH0/LQ0RheGRm4oU3F+nvjKS37w9BMwAPIcS5fXHKjDUZWr+LEWWCY02Gtmb74pQZYgQfQCQD8JQXpc4vnKT5Wsw6YpktdyW/Fe4MX7AI2gn0ByLOL9pjOiA/RQyOuSnq67P0qo3bF6WIvltbEgMADD5KfuKQuUZeTxCYtZnauvfuNRSE+lQvXCQzAM8vPzft6hvAX8nLy24l16C23zNxTJn39m2xkdwAAINrDEuqzEcqWmyitm/RwuoMbXV5oWFxsMu4hISKAXgQMf9331g+2dnUk0FTBy2yk1XW2XrVS+/cY3iflgaqBuD5xeemv92pVy18/7uro+KtjXP0qmuFt2u2SZ3ufcGEAXhW7DVVZCWrCmLVCHP0qmv3T9a8sz5Xt5m2Fh6mDMCztLL105/pVLmx0jRkJ6ushZPGvLm5IJm5pfVMGoAHEbNLqszl0dhZnJeqdk3UxjcgwIcfFKXupK3HH0wbwJOyWuvmn3rdaz45fy2btpZAzJigNC+bMvZdFtr3YIgaA/AgouKVWuvGNpt75Q89fVn1ZscYmnpyDeobdyTGN6Vrub0v5utek2oCRyiizgDeIOKUVfvat6Vq4ozNV1zTxF6fOEevutbrRtvaadqPn54z/kP+1O1oJeoN4AtEnF5WZ13d1OW6W6tUJCVwCu0ZiyONU5D4OALciQ7HsFflzr8toX8Asb8fwe0ewL6+AXBl6ZQ/5hjUDRa7u31Tnq4iFt+v9D8Ycx7vQQK9gQAAAABJRU5ErkJggg==',
  twitter:
    'data:image/png;base64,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',
};
const { open } = useInAppBrowser();
const { t } = useI18n();
const { showComfirmDialog } = useNotify();
const { commonStroe, getThreePartyConfig } = useCommon();
const { hotText, getHotInfoList } = useInfoMessage();
const { miningStroe, isMining, getMiningInfoConfig, startMining, stopMining } =
  useMining();
const router = useCustomRouter();

const state = reactive({
  refreshLoading: false,
});

function formatMillisecondsToTime(milliseconds: number) {
  let totalSeconds = Math.floor(milliseconds / 1000);
  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;

  // 格式化为 "00:00:00" 格式
  let formattedTime = `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return formattedTime;
}

const time = computed(() => {
  if (!isMining.value) return 0;

  const current = new Date().getTime() / 1000;
  const start = miningStroe.info?.startDateUnix;
  const speed = miningStroe.info?.speedTime * 60;

  const result = (3600 - ((current - start + speed) % 3600)) * 1000;

  console.log('=============================');
  console.log('后台返回数据：', JSON.stringify(miningStroe.info));
  console.log('当前时间：', current);
  console.log('开始时间：', start);
  console.log('速度：', speed);
  console.log('倒计时毫秒：', result);
  console.log('倒计时(00:00:00)', formatMillisecondsToTime(result));
  console.log('=============================');

  return result;
});

const startMiningEvent = () => {
  if (miningStroe.info?.identityStatus === 1) {
    startMining();
    return;
  }

  showComfirmDialog({
    title: t('info'),
    content: t('kyc_unverified_tips'),
    confirm() {
      router.push({ name: RouterNameEnum.KYC });
    },
  });
};

const stopMiningEvent = () => {
  if (isMining.value) {
    showComfirmDialog({
      title: t('info'),
      content: t('mining_stop_tips'),
      confirm() {
        stopMining();
      },
    });
  }
};

const end = () => {
  getMiningInfoConfig();
};

const refreshList = async () => {
  try {
    state.refreshLoading = true;
    await getHotInfoList();
    await getThreePartyConfig();
    await getMiningInfoConfig();
  } catch (error) {
  } finally {
    state.refreshLoading = false;
  }
};

const gotoPoolDetails = () => {
  router.push({ name: RouterNameEnum.POOL });
};

const openWindow = (item: any) => {
  open(item.mark);
};

onBeforeMount(() => {
  getHotInfoList();
  getThreePartyConfig();
  getMiningInfoConfig();
});
</script>
<style scoped lang="scss">
.home {
  padding: 0 15px 65px 15px;

  &-message {
    padding: 5px 0 0 0;

    .van-notice-bar {
      background-color: #d2e0f8;
      color: #4a5aff;
      font-size: 12px;
      border-radius: 50px;
      height: 24px;
    }
  }

  &-record {
    padding: 10px 0 0 0;

    > img {
      width: 20px;
      height: 20px;
    }
  }

  &-circle {
    .circle-wrap {
      width: 247px;
      height: 247px;
      margin: 25px auto;
      border-radius: 50%;
      position: relative;
      background-image: linear-gradient(
        180deg,
        rgba(249, 250, 255, 0.4156862745),
        rgba(194, 199, 245, 0.9019607843)
      );
      box-shadow: 0 5px 5px 1px #abbeee95;
    }

    .deposit-btn {
      background-color: #d2e0f8;
      padding: 6px 12px;
      border-radius: 50px;
      font-size: 16px;
      color: #4a5aff;
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 999;
      border: 0;
      outline: 0;
    }

    .circle-content {
      position: absolute;
      left: 17px;
      top: 17px;
      width: 212px;
      height: 212px;
      border-radius: 50%;
      background-color: #fff;
      z-index: 2;

      .bg-ring {
        position: absolute;
        width: 100%;
        height: 100%;
        left: 0;
        top: 0;
        transform: scale(0.85);
      }
    }

    .shadow-ring {
      width: 100%;
      height: 100%;
      transform: scale(0.85);
      position: absolute;
      left: 0;
      top: 0;
      border-radius: 50%;
      box-shadow: 0 0 38px 2px #9dacea;
    }

    .ring-wrap {
      width: 100%;
      height: 100%;
      position: relative;
      z-index: 9;
      border-radius: 50%;
      transform: scale(0.92);

      > svg {
        width: 100%;
        height: 100%;
        position: relative;
        z-index: -1;
      }
    }

    .doing {
      animation: rotation 10s linear infinite;
    }

    .dot {
      width: 25px;
      height: 25px;
      opacity: 1;
      box-shadow: 0 2px 4px #3553cca1;
      -webkit-backdrop-filter: blur(16px);
      backdrop-filter: blur(16px);
      position: absolute;
      left: 48%;
      top: -6px;
      border-radius: 50%;
      z-index: 999999;

      &::after {
        content: '';
        width: 100%;
        height: 100%;
        position: absolute;
        left: 0;
        top: 0;
        border-radius: 50%;
        background-color: #fff;
        transform: scale(0.65);
        box-shadow: 0 0 1px 1px #92a3e569;
      }
    }
  }

  &-pool {
    font-size: 14px;

    .pool-info-wrap {
      text-align: center;
    }

    .text {
      color: rgba(0, 0, 0, 0.4);
    }

    .pool-info-content {
      margin-top: 15px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      place-items: center;

      .pool-info-item {
        position: relative;
        text-align: left;
        padding: 0 10px;
        white-space: nowrap;
        display: flex;
        justify-content: flex-start;
        align-items: flex-start;

        &:not(:last-child):after {
          content: '';
          width: 1px;
          height: 25px;
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          background-color: #fff;
        }
      }
    }
  }

  &-chart {
    .community-item-wrap {
      background-color: #fff;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-radius: 18px;
      padding: 14px 15px;
      cursor: pointer;
    }

    .text {
      color: rgba(0, 0, 0, 0.65);
      margin-top: 4px;
    }

    .rotate-90deg {
      transform: rotate(-90deg);
    }
  }
}

@keyframes rotation {
  0% {
    transform: scale(0.92) rotate(0);
  }

  to {
    transform: scale(0.92) rotate(360deg);
  }
}
</style>
