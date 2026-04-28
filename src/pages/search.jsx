import React, { useState } from 'react';
import { Box, Typography, Slider, TextField, Checkbox, FormControlLabel, Button, Divider, IconButton, Select, MenuItem, InputAdornment, Stack, Chip } from '@mui/material';
import { Minus, ChevronDown, Plus, Check, X } from 'lucide-react'; // Ислоҳ шуд
import CarCard from '../components/CardCard/CardCard';

const Search = () => {
  const [price, setPrice] = useState([1200, 152444]);

  const handlePriceChange = (event, newValue) => {
    setPrice(newValue);
  };

  const handleDelete = () => {
    console.info('Филтр нест карда шуд');
  };

  const greenColor = '#009661';
  const lightGreen = '#e6f5ef';
  const lightGreenBg = '#e6f5ef'; // Ислоҳ шуд

  return (
    <>
      <div className='lg:flex items-start justify-center gap-6 w-[80%] m-auto pt-8 pb-8'>
        <div className='hidden lg:block'>
        <Box sx={{ width: 280, p: 2, bgcolor: 'white', borderRadius: 2, border: '1px solid #f0f0f0' }}>
          {/* ... боқимондаи коди шумо бетағйир ... */}
          
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Minus size={18} style={{ marginRight: 8 }} />
              <Typography fontWeight="600">Цена, €</Typography>
            </Box>
            
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <TextField 
                size="small" 
                label="От" 
                value={price[0]} 
                sx={{ '& .MuiInputBase-input': { color: greenColor, fontWeight: '600' } }}
              />
              <TextField 
                size="small" 
                label="До" 
                value={price[1]} 
                sx={{ '& .MuiInputBase-input': { color: greenColor, fontWeight: '600' } }}
              />
            </Box>
            
            <Slider
              value={price}
              onChange={handlePriceChange}
              min={1200}
              max={200000}
              sx={{
                color: greenColor,
                '& .MuiSlider-thumb': { bgcolor: greenColor },
                '& .MuiSlider-track': { bgcolor: greenColor },
                '& .MuiSlider-rail': { bgcolor: '#e0e0e0' }
              }}
            />
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Minus size={18} style={{ marginRight: 8 }} />
              <Typography fontWeight="600">Тип транспорта</Typography>
            </Box>
            <Select
              fullWidth
              size="small"
              value="Грузовики"
              IconComponent={() => <ChevronDown size={20} style={{ marginRight: 10, color: greenColor }} />}
            >
              <MenuItem value="Грузовики">Грузовики</MenuItem>
            </Select>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Minus size={18} style={{ marginRight: 8 }} />
              <Typography fontWeight="600">Производитель</Typography>
            </Box>
            {['Volkswagen', 'Man', 'Mercedes benz', 'Scania', 'Volvo', 'Iveco', 'Van Hool'].map((brand) => (
              <FormControlLabel
                key={brand}
                control={
                  <Checkbox 
                    size="small" 
                    checked={brand === 'Man' || brand === 'Volvo'}
                    sx={{ color: '#ccc', '&.Mui-checked': { color: greenColor } }} 
                  />
                }
                label={<Typography sx={{ fontSize: 14, color: (brand === 'Man' || brand === 'Volvo') ? greenColor : '#666' }}>{brand}</Typography>}
              />
            ))}
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Minus size={18} style={{ marginRight: 8 }} />
              <Typography fontWeight="600">Страна местонахождения</Typography>
            </Box>
            <TextField
              fullWidth
              size="small"
              placeholder="Франция; Италия"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Plus size={20} color={greenColor} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Minus size={18} style={{ marginRight: 8 }} />
              <Typography fontWeight="600">Коробка передач</Typography>
            </Box>
            <FormControlLabel
              control={<Checkbox size="small" sx={{ color: '#ccc' }} />}
              label={<Typography sx={{ fontSize: 14, color: '#666' }}>Коробка автомат</Typography>}
            />
            <FormControlLabel
              control={<Checkbox size="small" checked sx={{ color: greenColor, '&.Mui-checked': { color: greenColor } }} />}
              label={<Typography sx={{ fontSize: 14, color: greenColor }}>Механика</Typography>}
            />
          </Box>

          <Button
            fullWidth
            variant="contained"
            sx={{
              bgcolor: greenColor,
              '&:hover': { bgcolor: '#007a4f' },
              textTransform: 'none',
              fontWeight: '600',
              py: 1.5,
              mt: 2,
              borderRadius: 1.5
            }}
          >
            ПРИМЕНИТЬ
          </Button>
        </Box>
        </div>
        <div className='lg:hidden'>
        <Button sx={{color:"#009661",bgcolor:"lightgray",width:"99%", fontSize:"20px"}}>Открыть фильтр</Button>
        </div>
        <div className='lg:w-[65%]'>
        {/* Ин қисм дар компютер (desktop) намоён мешавад ва дар телефон пинҳон мешавад */}
<Stack 
  direction="row" 
  spacing={2} 
  alignItems="center" 
  sx={{ 
    display: { xs: 'none', md: 'flex' }, // Дар телефон пинҳон (none), дар md ва боло flex
    flexWrap: 'wrap', 
    gap: 1, 
    mt: 3 
  }}
>
  <Stack direction="row" alignItems="center" spacing={1}>
    <Typography sx={{ color: '#828b94', fontSize: '14px' }}>Цена</Typography>
    <Chip
      label="от 1200 до 152444"
      onDelete={handleDelete}
      deleteIcon={<X size={14} color={greenColor} />}
      sx={{
        backgroundColor: lightGreenBg,
        color: greenColor,
        fontWeight: '600',
        borderRadius: '6px',
      }}
    />
  </Stack>

  <Stack direction="row" alignItems="center" spacing={1}>
    <Typography sx={{ color: '#828b94', fontSize: '14px' }}>Тип транспорта</Typography>
    <Chip
      label="Грузовики"
      onDelete={handleDelete}
      deleteIcon={<X size={14} color={greenColor} />}
      sx={{
        backgroundColor: lightGreenBg,
        color: greenColor,
        fontWeight: '600',
        borderRadius: '6px',
      }}
    />
  </Stack>

  <Button
    variant="contained"
    sx={{
      backgroundColor: '#222',
      color: '#fff',
      textTransform: 'none',
      borderRadius: '8px',
      px: 2,
      '&:hover': { backgroundColor: '#333' },
    }}
  >
    Очистить всё
  </Button>
</Stack>

{/* Ин қисм ТАНҲО дар телефон (mobile) намоён мешавад (ба монанди расми image_4e1a39) */}
<Box 
  sx={{ 
    display: { xs: 'flex', md: 'none' }, // Дар телефон flex, дар md ва боло пинҳон
    justifyContent: 'space-between',
    alignItems: 'center',
    mt: 2,
    px: 1
  }}
>
  <Typography sx={{ fontWeight: '700', fontSize: '18px', color: '#222' }}>
    Фильтры: 2
  </Typography>
  
  <Button
    variant="contained"
    sx={{
      backgroundColor: '#222',
      color: '#fff',
      textTransform: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      px: 2,
      '&:hover': { backgroundColor: '#333' },
    }}
  >
    Очистить всё
  </Button>
</Box>
        <div className='flex items-center justify-between flex-wrap mt-6 mb-6'>
          <CarCard/>
          <CarCard/>
          <CarCard/>
          <CarCard/>
          <CarCard/>
          <CarCard/>
        </div>
        </div>
      </div>
    </>
  );
};

export default Search;