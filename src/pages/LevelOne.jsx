import bgLevel1 from '../assets/img/bg_level_1.jpeg'
import papanTulis from '../assets/img/papan_tulis.webp'
import burungCendrawasih from '../assets/img/burung_cendrawasih.webp'
import boySearching from '../assets/img/boy_searching.webp'

export default function LevelOne() {
    return (
        <main
            style={{ backgroundImage: `url(${bgLevel1})` }}
            className="relative w-screen h-screen flex bg-cover bg-center overflow-hidden"
        >
            <img className='absolute -scale-x-100 w-1/3 -bottom-5 left-20' src={boySearching} alt="boy_searching" />
            <img className='absolute w-1/4 h-auto left-0 top-0 translate-x-10/12' src={burungCendrawasih} alt="burung_cendrawasih" />
            <div className='relative w-full h-full'>
                <img className='absolute w-full h-[130%] -right-1/7 -top-1/4 translate-x-20' src={papanTulis} alt="papan_tulis" />
                <p>
                    Burung ini memiliki kebiasaan unik, yaitu tidak mengerami telurnya.
                    Telurnya ditanam di pasir atau tanah hangat agar menetas sendiri.
                    Ukuran telurnya jauh lebih besar dibanding burung lain.
                    Hewan tersebut banyak ditemukan di wilayah ...
                </p>
            </div>
        </main>
    )
}