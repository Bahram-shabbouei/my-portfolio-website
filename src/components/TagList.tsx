// src/components/TagList.tsx
import React from 'react';
import styles from './TagList.module.css';

const TagList: React.FC<{ tags: string[] }> = ({ tags }) => (
  <ul className={styles.tags}>
    {tags.map((tag) => <li key={tag}>{tag}</li>)}
  </ul>
);

export default TagList;
