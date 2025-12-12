import seriesData from '../api/seriesData.json'
import { Movie } from './Movie';

const FunctionComponent=()=>{debugger
   return(
    <div style={{backgroundColor:'grey'}}>
   <NetflixSeries/>
    </div>
   );
   
}

const NetflixSeries=()=>{return(seriesData.map((curele)=>{return(<Movie key={curele.id} movie={curele}/>);}));}
export default FunctionComponent