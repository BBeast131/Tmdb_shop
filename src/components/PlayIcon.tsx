import styles from "@/styles/Details.module.css";

export default function PlayIcon() {
  return (
    <div className={styles.playIcon}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 24C19.5228 24 24 19.5228 24 14C24 8.47715 19.5228 4 14 4C8.47715 4 4 8.47715 4 14C4 19.5228 8.47715 24 14 24Z"
          stroke="#746A64"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M12 10L18 14L12 18V10Z"
          stroke="#746A64"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  );
}
