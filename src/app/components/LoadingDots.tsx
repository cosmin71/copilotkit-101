export const LoadingDots = () => (
  <div className="loading-dots">
    <span>.</span>
    <span>.</span>
    <span>.</span>
    <style jsx>{`
      .loading-dots {
        display: inline-block;
        font-size: 24px;
        animation: blink 1.5s infinite;
      }
      .loading-dots span {
        animation: blink 1.5s infinite;
      }
      @keyframes blink {
        0% {
          opacity: 0.2;
        }
        20% {
          opacity: 1;
        }
        100% {
          opacity: 0.2;
        }
      }
    `}</style>
  </div>
);
