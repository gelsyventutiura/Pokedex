import ContentHeader from "../components/ContentHeader";
import PokemonGrid from "../components/Pokemon/PokemonGrid";

const Home = () => {
    return (
        <>
            <ContentHeader title="Pokédex" />
            <PokemonGrid />
        </>
    )
}

export default Home;