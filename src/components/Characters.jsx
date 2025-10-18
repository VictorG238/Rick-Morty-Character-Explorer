/**
  Characters Component
  Displays a grid of Rick and Morty characters with their details
 Object props - Component props
 Array props.characters - Array of character objects from the API
 Function props.setCharacters - Function to reset characters state
 */
export default function Characters(props) {

    const { characters, setCharacters } = props;

    // Function to reset characters and return to home page
    const resetCharacters = () => {
        setCharacters(null)
    }

    return (
        <div className="characters">
            <h1>Characters From JSX</h1>
            <span className="back-home" onClick={resetCharacters}> Go Back Home</span>

            {/* Grid container for all character cards */}
            <div className="container-characters">
                {/* Map through characters array and render each character card */}
                {characters.map((character, index) => (
                    <div className="character-container" key={index}>
                        {/* Character image section */}
                        <div>
                            <img src={character.image} alt={character.name} />
                        </div>

                        {/* Character information section */}
                        <div>
                            <h3>{character.name}</h3>

                            {/* Status indicator with conditional rendering for alive/dead */}
                            <h6>{character.status === "Alive" ? (
                                <>
                                    <span className="alive"> </span>
                                    Alive
                                </>
                            ) : (
                                <>
                                    <span className="dead"></span>
                                    Dead
                                </>

                            )}
                            </h6>

                            {/* Number of episodes the character appears in */}
                            <p>
                                <span className="text-grey"> Episodes: </span>
                                <span>{character.episode.length}</span>
                            </p>

                            {/* Character species */}
                            <p>
                                <span className="text-grey">Specie: </span>
                                <span>{character.species}</span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Back to home button at the bottom */}
            <span className="backHome" onClick={resetCharacters}>Back To Home</span>

        </div>
    )
}