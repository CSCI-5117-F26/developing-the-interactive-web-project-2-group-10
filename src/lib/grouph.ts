export const graph : {[building: string]: {[neighborhood: string]: {d: number; id: number}}} = {
    //below are only west bank

	'Heller Hall': {'Wilson Library': {d: 30, id: 10}, 'Blegen Hall': {d: 50, id: 11}},
	'Wilson Library': {'Humphrey School of Public Affairs': {d: 104, id: 9}, 'Heller Hall': {d: 30, id: 10}, 'Social Sciences Bldg': {d: 141, id: 118}, 'Blegen Hall': {d: 141, id: 118}},
	'Rarig Ctr': {'Ferguson Hall': {d: 208, id: 52}},
	'Mondale Hall': {'Willey Hall': {d: 78, id: 13}},
	'Hanson Hall': {'Nelson Hall': {d: 74, id: 56}},
	'Nelson Hall': {'Humphrey School of Public Affairs': {d: 118, id: 8}, '19th Avenue Ramp': {d: 17, id: 106}, 'Hanson Hall': {d: 74, id: 56}},
	'19th Avenue Ramp': {'Nelson Hall': {d: 17, id: 106}},
	'Willey Hall': {'Andersen Library': {d: 23, id: 107}, 'Blegen Hall': {d: 96, id: 57}, 'Mondale Hall': {d: 78, id: 13}},
	'Social Sciences Bldg': {'Blegen Hall': {d: 35, id: 12}, 'Wilson Library': {d: 141, id: 118}, 'Anderson Hall': {d: 50, id: 16}},
	'Ferguson Hall': {'Anderson Hall': {d: 68, id: 18}, 'Rarig Ctr': {d: 208, id: 52}},
	'Andersen Library': {'Willey Hall': {d: 23, id: 107}},
	'Blegen Hall': {'Heller Hall': {d: 50, id: 11}, 'Social Sciences Bldg': {d: 35, id: 12}, 'Willey Hall': {d: 96, id: 57}, 'Wilson Library': {d: 141, id: 118}},
	'Humphrey School of Public Affairs': {'Nelson Hall': {d: 118, id: 8}, 'Wilson Library': {d: 104, id: 9}},
	'Anderson Hall': {'Social Sciences Bldg': {d: 50, id: 16}, 'Ferguson Hall': {d: 68, id: 18}},
    
    //above are only west bank

    //below are only st paul

	'Coffey Hall': {'Student Ctr': {d: 134, id: 38}, 'Ruttan Hall': {d: 109, id: 37}},
	'Veterinary Science': {'Veterinary Medical Ctr South': {d: 161, id: 69}},
	'Veterinary Medical Ctr South': {'Veterinary Science': {d: 161, id: 69}, 'Veterinary Diagnostic Laboratory': {d: 54, id: 70}, 'Veterinary Medical Ctr North': {d: 179, id: 71}},
	'Green Hall': {'Skok Hall': {d: 43, id: 81}},
	'Learning & Environmental Sciences': {'Magrath Library': {d: 83, id: 73}},
	'Christensen Laboratory': {'Hayes Hall': {d: 70, id: 77}, 'Stakman Hall': {d: 21, id: 110}},
	'McNeal Hall': {'Ecology Bldg': {d: 40, id: 41}},
	'Borlaug Hall': {'Ecology Bldg': {d: 116, id: 75}, 'Soil Science': {d: 31, id: 82}, 'Stakman Hall': {d: 49, id: 78}, 'Hayes Hall': {d: 215, id: 76}},
	'Kaufert Laboratory': {'Hodson Hall': {d: 151, id: 42}, 'Skok Hall': {d: 151, id: 42}},
	'Alderman Hall': {'Hodson Hall': {d: 97, id: 79}},
	'Student Ctr': {'Dining Ctr': {d: 47, id: 72}, 'Coffey Hall': {d: 134, id: 38}},
	'Gortner Laboratory': {'Snyder Hall': {d: 68, id: 40}, 'Ecology Bldg': {d: 52, id: 94}},
	'Hodson Hall': {'Alderman Hall': {d: 97, id: 79}, 'Kaufert Laboratory': {d: 151, id: 42}},
	'Animal Science/Veterinary Medicine': {'Veterinary Medical Ctr North': {d: 9, id: 97}},
	'Snyder Hall': {'Biological Sciences': {d: 36, id: 74}, 'Gortner Laboratory': {d: 68, id: 40}},
	'Magrath Library': {'Ruttan Hall': {d: 180, id: 54}, 'Learning & Environmental Sciences': {d: 83, id: 73}},
	'Bailey Hall': {'Dining Ctr': {d: 9, id: 96}},
	'Hayes Hall': {'Borlaug Hall': {d: 215, id: 76}, 'Christensen Laboratory': {d: 70, id: 77}},
	'Soil Science': {'Borlaug Hall': {d: 31, id: 82}},
	'Skok Hall': {'Kaufert Laboratory': {d: 151, id: 42}, 'Green Hall': {d: 43, id: 81}},
	'Veterinary Medical Ctr North': {'Veterinary Medical Ctr South': {d: 179, id: 71}, 'Animal Science/Veterinary Medicine': {d: 9, id: 97}},
	'Dining Ctr': {'Bailey Hall': {d: 9, id: 96}, 'Student Ctr': {d: 47, id: 72}},
	'Ruttan Hall': {'Coffey Hall': {d: 109, id: 37}, 'Magrath Library': {d: 180, id: 54}},
	'Biological Sciences': {'Snyder Hall': {d: 36, id: 74}},
	'Veterinary Diagnostic Laboratory': {'Veterinary Medical Ctr South': {d: 54, id: 70}},
	'Ecology Bldg': {'Gortner Laboratory': {d: 52, id: 94}, 'McNeal Hall': {d: 40, id: 41}, 'Borlaug Hall': {d: 116, id: 75}},
	'Stakman Hall': {'Borlaug Hall': {d: 49, id: 78}, 'Christensen Laboratory': {d: 21, id: 110}}

    //above are only st paul




};
