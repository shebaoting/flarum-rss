import Extend from 'flarum/common/extenders';
import RssFeedPage from './components/RssFeedPage';
import RssItemPage from './components/RssItemPage';

export default [
  new Extend.Routes().add('rss.feed', '/aggregator', RssFeedPage),
  new Extend.Routes().add('rss.item', '/aggregator/item/:id', RssItemPage),
];
