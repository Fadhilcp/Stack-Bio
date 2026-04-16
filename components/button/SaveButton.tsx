function SaveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full mt-1 bg-indigo-500 hover:bg-indigo-400 text-white text-[13px] font-semibold rounded-xl py-2.5 transition-colors"
    >
      Save changes
    </button>
  );
}

export default SaveButton;