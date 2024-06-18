import { boot } from 'quasar/wrappers';
import {
  NoticeBar,
  List,
  Uploader,
  Skeleton,
  PullRefresh,
  CountDown,
  Field,
} from 'vant';
import 'vant/lib/index.css';
import Header from 'src/components/Header/Header.vue';
import PageList from 'src/components/PageList/PageList.vue';

export default boot(({ app }) => {
  app.use(NoticeBar);
  app.use(List);
  app.use(Uploader);
  app.use(Skeleton);
  app.use(PullRefresh);
  app.use(CountDown);
  app.use(Field);

  app.component('Headers', Header);
  app.component('PageList', PageList);
});
