import React from "react";

const BlogPagination = () => {
  return (
    <div className="pagination-wrap">
      <nav aria-label="Page navigation example">
        <ul className="pagination list-wrap">
          <li className="page-item">
            <a className="page-link" href="/blog">
              1
            </a>
          </li>
          <li className="page-item active">
            <a className="page-link" href="/blog">
              2
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="/blog">
              3
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="/blog">
              4
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default BlogPagination;
