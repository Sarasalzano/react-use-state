import languages from "../assets/languages";
import { useState } from "react";

export default function MyMain() {
  const [activeLanguage, setActiveLanguage] = useState(languages[0]);
   return (
    <div>
      {/* div dei bottoni in riga */}
      <div className="d-flex flex-wrap mb-3">
        {languages.map((language) => (
          <button key={language.id} type="button" className="btn btn-primary m-2" onClick={() => setActiveLanguage(language)}>
            {language.title}
          </button>
        ))}
      </div>
      {/* card con titolo e descrizione */}
      {activeLanguage && (<div className="text-box mt-3 p-3 border rounded">
          <h3>{activeLanguage.title}</h3>
          <p>{activeLanguage.description}</p>
        </div>
      )}
    </div>
  );
}

