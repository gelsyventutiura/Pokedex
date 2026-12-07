const typeColors = {
    Planta: "#4ade80",
    Fuego: "#fb923c",
    Agua: "#60a5fa",
    Eléctrico: "#facc15",
    Normal: "#d6d3d1",
};

const PokemonCard = ({ number, name, type, image }) => {
    const color = typeColors[type] ?? "#d6d3d1";
    return (
        <div
            className="w-52 rounded-2xl overflow-hidden bg-white border-2 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-200"
            style={{ borderColor: color }}
        >
            <div
                className="flex justify-center py-4"
                style={{ background: `radial-gradient(circle, white 0%, ${color}77 100%)` }}
            >
                <img src={image} alt={name} className="w-36 h-36 object-contain" />
            </div>
            <div className="p-4 text-center">
                <span className="text-xs font-bold opacity-60">
                    #{String(number).padStart(3, "0")}
                </span>
                <h3 className="text-xl font-bold">{name}</h3>
                <span
                    className="inline-block mt-2 px-4 py-1 rounded-full text-sm font-semibold text-[#25233a]"
                    style={{ background: color }}
                >
                    {type}
                </span>
            </div>
        </div>
    );
}

export default PokemonCard;