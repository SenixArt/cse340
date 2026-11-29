<%- include('partials/header') %>
<section class="page-section">
  <h2>Service Project Categories</h2>
  <ul class="category-list">
    <% categories.forEach((category) => { %>
      <% const categoryName = typeof category === 'string'
        ? category
        : (category.category_name || category.categoryName || category.name || category.category || category.title || Object.values(category).find((value) => typeof value === 'string' && !value.includes('.'))); %>
      <li class="category-item">
        <span><%= categoryName %></span>
      </li>
    <% }); %>
  </ul>
</section>
<%- include('partials/footer') %>
