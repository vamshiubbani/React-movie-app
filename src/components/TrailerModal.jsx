const TrailerModal = ({ videoId, onClose }) => {
  if (!videoId) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          allowFullScreen
        />
        <button onClick={onClose}>✖</button>
      </div>
    </div>
  );
};

export default TrailerModal;
