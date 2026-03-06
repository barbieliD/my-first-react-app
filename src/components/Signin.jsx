// @ts-check

import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";

export const Signin = () => {
  return (
    <>
      <Autocomplete
        disablePortal
        options={[
          {title: 'The Shawshank Redemption'}, 
          {title: 'The Godfather'}, 
          {title: 'The Dark Knight'}
        ]}
        getOptionLabel={(option) => option.title}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Movie" />}
      />
    </>
  );
}
