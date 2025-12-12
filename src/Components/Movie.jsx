import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import {Typography, Grid} from '@mui/material'

export const Movie=(props)=>{
    return(
 <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={4} key={props.key}>
            <Card sx={{maxWidth:600}}>
              <CardHeader title={props.movie.name}/>
              <CardMedia component='img' height="500" image={props.movie.image_url?props.movie.image_url:"None"}/>
               <CardContent>
                 <Typography variant='body2' sx={{color:'text.secondary'}}>
                     {props.movie.description}
                 </Typography>
                 <Typography variant='body2' sx={{color:'text.secondary'}}>
                     {props.movie.rating}
                 </Typography>
                 <Typography variant='body2' sx={{color:'text.secondary'}}>
                     {props.movie.cast}
                 </Typography>

               </CardContent>
            </Card>
            </Grid>
           </Grid> 
    );
}