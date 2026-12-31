import assert from 'node:assert/strict'
import { test } from 'node:test'
import store from '../src/store.js'

const feed = count => ({
  feed_article_list: Array.from({ length: count }, (_, index) => ({ index, isRead: false }))
})

test('empty feeds and articles have no selection', () => {
  store.commit('updateFeedsList', [])
  store.commit('changeCurrentFeedIndex', 0)
  store.commit('changeCurrentArticleIndex', 0)
  assert.equal(store.state.currentFeedIndex, -1)
  assert.equal(store.state.currentArticleIndex, -1)
  assert.deepEqual(store.getters.currentFeedArticleList, [])
  store.commit('markArticleAsRead')
  store.commit('markFeedAsRead')

  store.commit('updateFeedsList', [feed(0)])
  store.commit('changeCurrentFeedIndex', 0)
  store.commit('changeCurrentArticleIndex', 0)
  assert.equal(store.state.currentFeedIndex, 0)
  assert.equal(store.state.currentArticleIndex, -1)
})

test('read status is limited to the selected article or feed', () => {
  store.commit('updateFeedsList', [feed(1), feed(2)])
  store.commit('changeCurrentFeedIndex', 1)
  store.commit('changeCurrentArticleIndex', 1)
  store.commit('markArticleAsRead')
  assert.deepEqual(store.getters.currentFeedArticleList.map(a => a.isRead), [false, true])
  store.commit('markFeedAsRead')
  assert.deepEqual(store.getters.currentFeedArticleList.map(a => a.isRead), [true, true])
  assert.equal(store.state.feedsList[0].feed_article_list[0].isRead, false)
})

test('navigation and refresh keep selection in range', () => {
  store.commit('updateFeedsList', [feed(1), feed(2)])
  store.commit('changeCurrentFeedIndex', 2)
  store.commit('changeCurrentArticleIndex', 3)
  assert.equal(store.state.currentFeedIndex, 1)
  assert.equal(store.state.currentArticleIndex, 1)
  store.commit('updateFeedsList', [feed(1)])
  assert.equal(store.state.currentFeedIndex, 0)
  assert.equal(store.state.currentArticleIndex, 0)
  store.commit('updateFeedsList', [])
  assert.equal(store.state.currentFeedIndex, -1)
  assert.equal(store.state.currentArticleIndex, -1)
})
