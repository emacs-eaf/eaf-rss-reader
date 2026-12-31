<template>
  <div class="page">
    <FeedsList class="feeds-list" ref="feedslist"/>
    <ArticlesList class="articles-list" ref="articlelist" :pyobject="pyobject" />
  </div>
</template>

<script>
 import { markRaw } from 'vue';
 import { mapState } from 'vuex';
 import { QWebChannel } from "qwebchannel";
 import ArticlesList from "./ArticlesList.vue"
 import FeedsList from "./FeedsList.vue"

 export default {
   name: "ReaderMain",
   data () {
     return {
       pyobject: null
     };
   },
   computed: {
     ...mapState(['currentFeedIndex', 'currentArticleIndex'])
   },
   watch: {
     currentFeedIndex(index) {
       this.pyobject?.update_current_feed_index(index);
     },
     currentArticleIndex(index) {
       this.pyobject?.update_current_article_index(index);
     }
   },
   components:{
     ArticlesList,
     FeedsList,
   },
   mounted() {
     window.selectPrevFeed = this.selectPrevFeed;
     window.selectNextFeed = this.selectNextFeed;
     window.selectPrevArticle = this.selectPrevArticle;
     window.selectNextArticle = this.selectNextArticle;
     window.selectFirstFeed = this.selectFirstFeed;
     window.selectLastFeed = this.selectLastFeed;
     window.selectFirstArticle = this.selectFirstArticle;
     window.selectLastArticle = this.selectLastArticle;
   },
   created() {
     if (!window.qt) return;
     new QWebChannel(window.qt.webChannelTransport, channel => {
       window.pyobject = channel.objects.pyobject;
       this.pyobject = markRaw(window.pyobject);
       this.pyobject.update_current_feed_index(this.currentFeedIndex);
       this.pyobject.update_current_article_index(this.currentArticleIndex);
     });
   },
   methods: {
     selectNextFeed() {
       this.$refs.feedslist.selectFeedByIndex(this.currentFeedIndex + 1);
       this.$store.commit('changeCurrentArticleIndex', 0);
     },
     selectPrevFeed() {
       this.$refs.feedslist.selectFeedByIndex(this.currentFeedIndex - 1);
       this.$store.commit('changeCurrentArticleIndex', 0);
     },
     selectNextArticle() {
       if (this.currentFeedIndex != -1) {
        this.$refs.articlelist.selectArticleByIndex(this.currentArticleIndex + 1);
       }
     },
     selectPrevArticle() {
       if (this.currentFeedIndex != -1) {
        this.$refs.articlelist.selectArticleByIndex(this.currentArticleIndex - 1);
       }
     },
     selectFirstFeed() {
       this.$refs.feedslist.selectFeedByIndex(0);
       this.$store.commit('changeCurrentArticleIndex', 0);
     },
     selectLastFeed() {
       const last_index = this.$store.state.feedsList.length - 1;
       this.$refs.feedslist.selectFeedByIndex(last_index);
       this.$store.commit('changeCurrentArticleIndex', 0);
     },
     selectFirstArticle() {
       if (this.currentFeedIndex != -1) {
        this.$refs.articlelist.selectArticleByIndex(0);
       }
     },
     selectLastArticle() {
       if (this.currentFeedIndex != -1) {
        const last_index = this.$store.state.feedsList[this.currentFeedIndex].feed_article_list.length - 1;
        this.$refs.articlelist.selectArticleByIndex(last_index);
       }
     }
   }
 };
</script>

<style scoped>
 .page {
   width: 100%;
   height: 100%;
   display: flex;
   flex-direction: row;
 }

 .feeds-list {
   flex: 0 0 38.2%;
 }

 .articles-list {
   flex: 0 0 61.8%;
 }
</style>
