import React, {useState , useEffect} from 'react';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import { useNavigate, useParams } from 'react-router-dom';
 
const Player = () => {
    const {id} = useParams();
    const navigate = useNavigate();

    const [apiData , setApiData] = useState({
        name: '',
        key: '',
        published_at: '',
        typeof: ''
    })
    const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NDEwMjQ5NzNmZTY3NzZhMDY3NjEwODM4NjQ1YWUwMiIsIm5iZiI6MTc2MjA5NjAxMy4xODUsInN1YiI6IjY5MDc3MzhkYzBlNTI3MDYzZjU5ODMzMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.wiiCDte8eZw3S8tSNXs7UzNl1zReVtnrRCEsJe1beqk'
  }
};

useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
} , [])

fetch('https://api.themoviedb.org/3/movie/502356/videos?language=en-US', options)
  .then(res => res.json())
  .then(res => console.log(res))
  .catch(err => console.error(err));

    return (
        <div className="player">
            <img src={back_arrow_icon} alt="back-arrow" onClick={() => {navigate('/')}}/>
            <iframe width= '90%' height = '90%' src={`https://www.youtube.com/embed/${apiData.key}`} title="trailer" frameborder="0" allowFullScreen></iframe>
            <div className="player-info">
                <p>{apiData.published_at.slice(0, 10)}</p>
                <p>{apiData.name}</p>
                <p>{apiData.type}</p>
            </div>
        </div>
    )
}

export default Player;