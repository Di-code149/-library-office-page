function LibraryButton({ buttonLabel = "Click Me", buttonAction, onClickButton }) {
  return (
    <div>
      <button onClick={onClickButton || buttonAction} className="library-button">
        {buttonLabel}
      </button>
    </div>
  )
}

export default LibraryButton
