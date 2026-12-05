import type { Variants } from "motion/react";
import { motion } from "motion/react";
import styles from "./TeamSection.module.scss";

export interface MemberCardProps {
  name: string;
  title: string;
  image: string;
  variants: Variants;
}

export default function MemberCard({ name, title, image, variants }: MemberCardProps) {
  return (
    <motion.article
      className={styles.memberCard}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <img
        className={styles.memberImage}
        src={image}
        alt={`${name}, ${title}`}
        loading="lazy"
        decoding="async"
      />
      <div className={styles.memberDetails}>
        <p className={styles.memberName}>{name}</p>
        <p className={styles.memberTitle}>{title}</p>
      </div>
    </motion.article>
  );
}
