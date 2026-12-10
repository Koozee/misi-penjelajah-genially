export default function LevelStage({
    background,
    boardImage,
    decorations,
    boardClassName = 'w-[60%] -right-5 pl-14 pr-20 top-[21.5%]',
    children,
}) {
    return (
        <main
            style={{ backgroundImage: `url(${background})` }}
            className="relative w-screen h-screen flex bg-cover bg-center overflow-hidden select-none"
        >
            {decorations}

            {boardImage && (
                <img
                    draggable={false}
                    className="absolute w-full h-[130%] -right-1/7 -top-1/4 translate-x-20 pointer-events-none"
                    src={boardImage}
                    alt="papan_tulis"
                />
            )}

            <div className={`absolute z-999 flex flex-col gap-2.5 text-white ${boardClassName}`}>
                {children}
            </div>
        </main>
    )
}
