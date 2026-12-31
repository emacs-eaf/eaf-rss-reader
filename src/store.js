import { createStore } from 'vuex'

function selectedArticles(state) {
  return state.feedsList[state.currentFeedIndex]?.feed_article_list ?? []
}

function clampIndex(index, length) {
  return Math.min(Math.max(index, -1), length - 1)
}

export default createStore({
  state: {
    feedsList: [],
    feedsLinkList: [],
    currentFeedIndex: -1,
    currentArticleIndex: -1
  },
  mutations: {
    updateFeedsList(state, infos) {
      state.feedsList = infos
      state.currentFeedIndex = clampIndex(state.currentFeedIndex, infos.length)
      state.currentArticleIndex = clampIndex(state.currentArticleIndex, selectedArticles(state).length)
    },
    updateFeedsLinkList(state, infos) {
      state.feedsLinkList = infos
    },
    changeCurrentFeedIndex(state, index) {
      state.currentFeedIndex = clampIndex(index, state.feedsList.length)
    },
    changeCurrentArticleIndex(state, index) {
      state.currentArticleIndex = clampIndex(index, selectedArticles(state).length)
    },
    markArticleAsRead(state) {
      const article = selectedArticles(state)[state.currentArticleIndex]
      if (article) article.isRead = true
    },
    markFeedAsRead(state) {
      for (const article of selectedArticles(state)) article.isRead = true
    }
  },
  getters: {
    currentFeedArticleList: selectedArticles
  }
})
