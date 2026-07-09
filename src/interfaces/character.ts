export interface CharacterAttribute {
    "slug": string,
    "alias_names": string[],
    "animagus": null | string,
    "blood_status": null | string,
    "boggart": null | string,
    "born": string | null,
    "died": null | string,
    "eye_color": null | string,
    "family_members": string[],
    "gender": string | null,
    "hair_color": null | string,
    "height": null | string,
    "house": null | string,
    "image": null | string,
    "jobs": string[],
    "marital_status": null | string,
    "name": string,
    "nationality": null | string,
    "patronus": null | string,
    "romances": string[],
    "skin_color": null | string, 
    "species": null | string,
    "titles": string[],
    "wands": string[],
    "weight": null | string,
    "wiki": string
}

export interface HarryPotterCharacter {
    "id": string,
    "type": string,
    "attributes": CharacterAttribute,
    "links": {
    "self": string
    }
}