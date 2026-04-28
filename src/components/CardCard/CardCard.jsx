import React from 'react';
import { 
  Card, 
  CardMedia, 
  CardContent, 
  Typography, 
  Box, 
  Chip, 
  Stack 
} from '@mui/material';
import { MapPin } from 'lucide-react';
import img from "../../assets/image.png";

const CarCard = () => {
  return (
    <Card sx={{ maxWidth: 380, borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden',margin:"15px 0px" }}>
        <img src={img} alt="" />
      <CardContent sx={{ p: 2 }}>
        <Typography sx={{ color: '#adb5bd', fontSize: '14px', mb: 1 }}>
          Закрытые грузопассажирские автомобили
        </Typography>
        <Typography 
          variant="h5" 
          sx={{ 
            fontWeight: '600', 
            fontSize: '22px', 
            lineHeight: 1.2, 
            mb: 2,
            color: '#212529' 
          }}
        >
          Opel COMBO Airco Elct Ramen Stuurbediening
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
          <Chip 
            label="2015" 
            sx={{ bgcolor: '#f8f9fa', borderRadius: '4px', fontWeight: '500', color: '#212529' }} 
          />
          <Chip 
            label="2 000 kg" 
            sx={{ bgcolor: '#f8f9fa', borderRadius: '4px', fontWeight: '500', color: '#212529' }} 
          />
          <Chip 
            label="490 574 km" 
            sx={{ bgcolor: '#f8f9fa', borderRadius: '4px', fontWeight: '500', color: '#212529' }} 
          />
        </Stack>

        <Box sx={{ borderTop: '1px solid #eee', pt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <MapPin size={20} color="#009661" />
            <Box>
              <Typography sx={{ fontSize: '14px', fontWeight: '500', color: '#828b94' }}>
                Garage van Nierop
              </Typography>
              <Typography sx={{ fontSize: '14px', color: '#828b94' }}>
                Netherlands
              </Typography>
            </Box>
          </Box>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: '700', 
              fontSize: '28px', 
              color: '#212529' 
            }}
          >
            1 500€
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CarCard;