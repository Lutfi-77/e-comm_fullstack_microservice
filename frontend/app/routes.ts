import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes';

export default [
  layout('layouts/user/UserLayout.tsx', [
    index('features/home/Home.tsx'),
    route('/product/:slug', './features/product/detail/ProductDetail.tsx'),
  ]),
  route('/login', './features/auth/user/LoginUser.tsx'),
  route('/register', './features/auth/user/RegisterUser.tsx'),
] satisfies RouteConfig;
