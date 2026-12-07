import { getEntries } from '../../store/pokedex';
import PokemonCard from './PokemonCard';

const PokemonGrid = () => {
    const entries = getEntries();
    return (
        <section className="flex flex-wrap gap-4">
            {entries.map((p) => (
                <PokemonCard
                    key={p.number}
                    number={p.number}
                    name={p.name}
                    type={p.type}
                    image={p.image}
                />
            ))}
        </section>
    );
}

export default PokemonGrid;