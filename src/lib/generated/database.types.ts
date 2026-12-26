
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "boravak": {
                  Row: {
                    "id": string,"kod": string,"kraj": string,"kreirano": string,"napomena": string,"pocetak": string,"porodica_id": string,"vrsta": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"kod": string,"kraj": string,"kreirano"?: string,"napomena"?: string,"pocetak": string,"porodica_id": string,"vrsta": string
                  }
                  Update: {
                    "id"?: string,"kod"?: string,"kraj"?: string,"kreirano"?: string,"napomena"?: string,"pocetak"?: string,"porodica_id"?: string,"vrsta"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "boravak_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"dete": {
                  Row: {
                    "id": string,"ime": string,"kreirano": string,"porodica_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"ime": string,"kreirano"?: string,"porodica_id": string
                  }
                  Update: {
                    "id"?: string,"ime"?: string,"kreirano"?: string,"porodica_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "dete_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"dogadjaj": {
                  Row: {
                    "ceo_dan": boolean,"datum": string,"id": string,"izuzeti": (string)[],"kraj": string,"kreirano": string,"mesto": string,"napomena": string,"naziv": string,"pocetak": string,"ponavljanje": NonNullable<Json>,"porodica_id": string,"vodi": string | null,"vrsta": string
                  }
                  ComputedFields: never
                  Insert: {
                    "ceo_dan"?: boolean,"datum": string,"id"?: string,"izuzeti"?: (string)[],"kraj"?: string,"kreirano"?: string,"mesto"?: string,"napomena"?: string,"naziv": string,"pocetak"?: string,"ponavljanje"?: NonNullable<Json>,"porodica_id": string,"vodi"?: string | null,"vrsta": string
                  }
                  Update: {
                    "ceo_dan"?: boolean,"datum"?: string,"id"?: string,"izuzeti"?: (string)[],"kraj"?: string,"kreirano"?: string,"mesto"?: string,"napomena"?: string,"naziv"?: string,"pocetak"?: string,"ponavljanje"?: NonNullable<Json>,"porodica_id"?: string,"vodi"?: string | null,"vrsta"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "dogadjaj_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"dokument": {
                  Row: {
                    "datum": string | null,"id": string,"kategorija": string,"napomena": string,"naziv": string,"obrisan": string | null,"obrisao": string | null,"otpremio": string,"otpremljeno": string,"porodica_id": string,"putanja": string,"tip": string,"velicina": number
                  }
                  ComputedFields: never
                  Insert: {
                    "datum"?: string | null,"id": string,"kategorija": string,"napomena"?: string,"naziv": string,"obrisan"?: string | null,"obrisao"?: string | null,"otpremio": string,"otpremljeno"?: string,"porodica_id": string,"putanja": string,"tip": string,"velicina": number
                  }
                  Update: {
                    "datum"?: string | null,"id"?: string,"kategorija"?: string,"napomena"?: string,"naziv"?: string,"obrisan"?: string | null,"obrisao"?: string | null,"otpremio"?: string,"otpremljeno"?: string,"porodica_id"?: string,"putanja"?: string,"tip"?: string,"velicina"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "dokument_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"dokument_brisanje": {
                  Row: {
                    "dokument_id": string | null,"id": string,"kategorija": string,"naziv": string,"odgovoreno": string | null,"odgovorio": string | null,"porodica_id": string,"predlozeno": string,"predlozio": string,"stanje": string,"zavrseno": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "dokument_id"?: string | null,"id"?: string,"kategorija": string,"naziv": string,"odgovoreno"?: string | null,"odgovorio"?: string | null,"porodica_id": string,"predlozeno"?: string,"predlozio": string,"stanje"?: string,"zavrseno"?: string | null
                  }
                  Update: {
                    "dokument_id"?: string | null,"id"?: string,"kategorija"?: string,"naziv"?: string,"odgovoreno"?: string | null,"odgovorio"?: string | null,"porodica_id"?: string,"predlozeno"?: string,"predlozio"?: string,"stanje"?: string,"zavrseno"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "dokument_brisanje_dokument_id_fkey"
      columns: ["dokument_id"]
isOneToOne: false
      referencedRelation: "dokument"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "dokument_brisanje_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"dokument_trag": {
                  Row: {
                    "dokument_id": string,"id": number,"kada": string,"ko": string | null,"porodica_id": string,"vrsta": string
                  }
                  ComputedFields: never
                  Insert: {
                    "dokument_id": string,"id"?: never,"kada"?: string,"ko"?: string | null,"porodica_id": string,"vrsta": string
                  }
                  Update: {
                    "dokument_id"?: string,"id"?: never,"kada"?: string,"ko"?: string | null,"porodica_id"?: string,"vrsta"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "dokument_trag_dokument_id_fkey"
      columns: ["dokument_id"]
isOneToOne: false
      referencedRelation: "dokument"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "dokument_trag_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"dozvoljeni_osnivac": {
                  Row: {
                    "dodato": string,"email": string
                  }
                  ComputedFields: never
                  Insert: {
                    "dodato"?: string,"email": string
                  }
                  Update: {
                    "dodato"?: string,"email"?: string
                  }
                  Relationships: [
                    
                  ]
                },"karton_izmena": {
                  Row: {
                    "autor": string | null,"grupa": string,"id": string,"kada": string,"naziv": string,"novo": Json | null,"porodica_id": string,"staro": Json | null,"unos_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "autor"?: string | null,"grupa": string,"id"?: string,"kada"?: string,"naziv": string,"novo"?: Json | null,"porodica_id": string,"staro"?: Json | null,"unos_id": string
                  }
                  Update: {
                    "autor"?: string | null,"grupa"?: string,"id"?: string,"kada"?: string,"naziv"?: string,"novo"?: Json | null,"porodica_id"?: string,"staro"?: Json | null,"unos_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "karton_izmena_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"karton_unos": {
                  Row: {
                    "detalji": Json | null,"grupa": string,"id": string,"izmenio": string | null,"izmenjeno": string,"naziv": string,"porodica_id": string,"vrednost": string
                  }
                  ComputedFields: never
                  Insert: {
                    "detalji"?: Json | null,"grupa": string,"id"?: string,"izmenio"?: string | null,"izmenjeno"?: string,"naziv": string,"porodica_id": string,"vrednost"?: string
                  }
                  Update: {
                    "detalji"?: Json | null,"grupa"?: string,"id"?: string,"izmenio"?: string | null,"izmenjeno"?: string,"naziv"?: string,"porodica_id"?: string,"vrednost"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "karton_unos_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"obavestenje": {
                  Row: {
                    "greska": string | null,"hitno": boolean,"id": string,"kreirano": string,"naslov": string,"porodica_id": string,"poslato": string | null,"putanja": string,"tekst": string,"vrsta": string,"za_roditelja": string
                  }
                  ComputedFields: never
                  Insert: {
                    "greska"?: string | null,"hitno"?: boolean,"id"?: string,"kreirano"?: string,"naslov": string,"porodica_id": string,"poslato"?: string | null,"putanja"?: string,"tekst"?: string,"vrsta": string,"za_roditelja": string
                  }
                  Update: {
                    "greska"?: string | null,"hitno"?: boolean,"id"?: string,"kreirano"?: string,"naslov"?: string,"porodica_id"?: string,"poslato"?: string | null,"putanja"?: string,"tekst"?: string,"vrsta"?: string,"za_roditelja"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "obavestenje_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"porodica": {
                  Row: {
                    "brisanje_odobreno": string | null,"id": string,"kreirano": string,"kreirao": string
                  }
                  ComputedFields: never
                  Insert: {
                    "brisanje_odobreno"?: string | null,"id"?: string,"kreirano"?: string,"kreirao": string
                  }
                  Update: {
                    "brisanje_odobreno"?: string | null,"id"?: string,"kreirano"?: string,"kreirao"?: string
                  }
                  Relationships: [
                    
                  ]
                },"pozivnica": {
                  Row: {
                    "email": string | null,"id": string,"iskoriscena": string | null,"iskoristio": string | null,"istice": string,"kreirano": string,"porodica_id": string,"pozvao": string,"token_hash": string,"uloga": string
                  }
                  ComputedFields: never
                  Insert: {
                    "email"?: string | null,"id"?: string,"iskoriscena"?: string | null,"iskoristio"?: string | null,"istice"?: string,"kreirano"?: string,"porodica_id": string,"pozvao": string,"token_hash": string,"uloga": string
                  }
                  Update: {
                    "email"?: string | null,"id"?: string,"iskoriscena"?: string | null,"iskoristio"?: string | null,"istice"?: string,"kreirano"?: string,"porodica_id"?: string,"pozvao"?: string,"token_hash"?: string,"uloga"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "pozivnica_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"raspored_casova": {
                  Row: {
                    "casovi": NonNullable<Json>,"izmenio": string | null,"izmenjeno": string,"napomena": string,"porodica_id": string,"slika": string | null,"tabela": NonNullable<Json>
                  }
                  ComputedFields: never
                  Insert: {
                    "casovi"?: NonNullable<Json>,"izmenio"?: string | null,"izmenjeno"?: string,"napomena"?: string,"porodica_id": string,"slika"?: string | null,"tabela"?: NonNullable<Json>
                  }
                  Update: {
                    "casovi"?: NonNullable<Json>,"izmenio"?: string | null,"izmenjeno"?: string,"napomena"?: string,"porodica_id"?: string,"slika"?: string | null,"tabela"?: NonNullable<Json>
                  }
                  Relationships: [
                    {
      foreignKeyName: "raspored_casova_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: true
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"roditelj": {
                  Row: {
                    "adresa": string,"boja": string,"brisanje_zatrazeno": string | null,"ime": string,"kontakt_email": string,"korisnik": string,"napomena": string,"obavestenja": string,"oznaka": string,"oznaka_akuzativ": string,"oznaka_genitiv": string,"porodica_id": string,"poslednja_poseta": string | null,"pridruzen": string,"profil_izmenjen": string | null,"telefon": string,"uloga": string
                  }
                  ComputedFields: never
                  Insert: {
                    "adresa"?: string,"boja": string,"brisanje_zatrazeno"?: string | null,"ime"?: string,"kontakt_email"?: string,"korisnik": string,"napomena"?: string,"obavestenja"?: string,"oznaka": string,"oznaka_akuzativ": string,"oznaka_genitiv": string,"porodica_id": string,"poslednja_poseta"?: string | null,"pridruzen"?: string,"profil_izmenjen"?: string | null,"telefon"?: string,"uloga": string
                  }
                  Update: {
                    "adresa"?: string,"boja"?: string,"brisanje_zatrazeno"?: string | null,"ime"?: string,"kontakt_email"?: string,"korisnik"?: string,"napomena"?: string,"obavestenja"?: string,"oznaka"?: string,"oznaka_akuzativ"?: string,"oznaka_genitiv"?: string,"porodica_id"?: string,"poslednja_poseta"?: string | null,"pridruzen"?: string,"profil_izmenjen"?: string | null,"telefon"?: string,"uloga"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "roditelj_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"stavka": {
                  Row: {
                    "datum": string | null,"hitno": boolean,"id": string,"izmenjeno": string,"kreirano": string,"naslov": string,"oblast": string,"odluka": string | null,"opis": string,"otvorio": string,"porodica_id": string,"stanje": string,"vazno": boolean,"zatvaranje_predlozio": string | null,"zatvoreno": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "datum"?: string | null,"hitno"?: boolean,"id"?: string,"izmenjeno"?: string,"kreirano"?: string,"naslov": string,"oblast": string,"odluka"?: string | null,"opis"?: string,"otvorio": string,"porodica_id": string,"stanje"?: string,"vazno"?: boolean,"zatvaranje_predlozio"?: string | null,"zatvoreno"?: string | null
                  }
                  Update: {
                    "datum"?: string | null,"hitno"?: boolean,"id"?: string,"izmenjeno"?: string,"kreirano"?: string,"naslov"?: string,"oblast"?: string,"odluka"?: string | null,"opis"?: string,"otvorio"?: string,"porodica_id"?: string,"stanje"?: string,"vazno"?: boolean,"zatvaranje_predlozio"?: string | null,"zatvoreno"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "stavka_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                },"unos": {
                  Row: {
                    "autor": string,"id": string,"kreirano": string,"porodica_id": string,"stavka_id": string,"tekst": string,"vrsta": string
                  }
                  ComputedFields: never
                  Insert: {
                    "autor": string,"id"?: string,"kreirano"?: string,"porodica_id": string,"stavka_id": string,"tekst"?: string,"vrsta": string
                  }
                  Update: {
                    "autor"?: string,"id"?: string,"kreirano"?: string,"porodica_id"?: string,"stavka_id"?: string,"tekst"?: string,"vrsta"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "unos_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "unos_stavka_id_fkey"
      columns: ["stavka_id"]
isOneToOne: false
      referencedRelation: "stavka"
      referencedColumns: ["id"]
    }
                  ]
                },"zahtev_kalendara": {
                  Row: {
                    "boravak_id": string | null,"boravci": NonNullable<Json>,"dogadjaj": Json | null,"dogadjaj_id": string | null,"id": string,"jednom": string | null,"kreirano": string,"porodica_id": string,"poruka": string,"predlozio": string,"predmet": string,"razlog": string | null,"reseno": string | null,"resio": string | null,"stanje": string,"vrsta": string,"opis_zahteva": string | null,"zahtev_je_hitan": boolean | null
                  }
                  ComputedFields: "opis_zahteva" | "zahtev_je_hitan"
                  Insert: {
                    "boravak_id"?: string | null,"boravci"?: NonNullable<Json>,"dogadjaj"?: Json | null,"dogadjaj_id"?: string | null,"id"?: string,"jednom"?: string | null,"kreirano"?: string,"porodica_id": string,"poruka"?: string,"predlozio": string,"predmet"?: string,"razlog"?: string | null,"reseno"?: string | null,"resio"?: string | null,"stanje"?: string,"vrsta": string
                  }
                  Update: {
                    "boravak_id"?: string | null,"boravci"?: NonNullable<Json>,"dogadjaj"?: Json | null,"dogadjaj_id"?: string | null,"id"?: string,"jednom"?: string | null,"kreirano"?: string,"porodica_id"?: string,"poruka"?: string,"predlozio"?: string,"predmet"?: string,"razlog"?: string | null,"reseno"?: string | null,"resio"?: string | null,"stanje"?: string,"vrsta"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "zahtev_kalendara_porodica_id_fkey"
      columns: ["porodica_id"]
isOneToOne: false
      referencedRelation: "porodica"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "aktiviraj_stavku":
{ Args: { "p_id": string,"p_napomena": string }; Returns: undefined
                           },
"brisanje_porodice_odobreno":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"cist_boravak":
{ Args: { "b": Json }; Returns: Json
                           },
"cist_dogadjaj":
{ Args: { "d": Json }; Returns: Json
                           },
"dodaj_dokument":
{ Args: { "p_datum": string,"p_id": string,"p_kategorija": string,"p_napomena": string,"p_naziv": string,"p_putanja": string }; Returns: string
                           },
"dodaj_roditelja":
{ Args: { "p_korisnik": string,"p_porodica": string,"p_uloga": string }; Returns: undefined
                           },
"drugi_roditelj":
{ Args: { "p_od": string,"p_porodica": string }; Returns: string
                           },
"glagol":
{ Args: { "p_korisnik": string,"p_on": string,"p_ona": string }; Returns: string
                           },
"hes":
{ Args: { "p_token": string }; Returns: string
                           },
"ispravan_datum":
{ Args: { "t": string }; Returns: boolean
                           },
"ispravan_trenutak":
{ Args: { "t": string }; Returns: boolean
                           },
"ispravno_vreme":
{ Args: { "t": string }; Returns: boolean
                           },
"izmeni_dokument":
{ Args: { "p_datum": string,"p_id": string,"p_kategorija": string,"p_napomena": string,"p_naziv": string }; Returns: undefined
                           },
"izmeni_stavku":
{ Args: { "p_id": string,"p_izmena": Json }; Returns: undefined
                           },
"kreiraj_porodicu":
{ Args: { "p_ime_deteta": string,"p_uloga": string }; Returns: string
                           },
"mfa_ispunjen":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"mogu_da_otvorim_prostor":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"moj_dokument":
{ Args: { "p_id": string }; Returns: {
              "datum": string | null,
"id": string,
"kategorija": string,
"napomena": string,
"naziv": string,
"obrisan": string | null,
"obrisao": string | null,
"otpremio": string,
"otpremljeno": string,
"porodica_id": string,
"putanja": string,
"tip": string,
"velicina": number
            }
                          SetofOptions: {
        from: "*"
        to: "dokument"
        isOneToOne: true
        isSetofReturn: false
      } },
"moj_prostor":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"moj_zahtev":
{ Args: { "p_id": string }; Returns: {
              "boravak_id": string | null,
"boravci": NonNullable<Json>,
"dogadjaj": Json | null,
"dogadjaj_id": string | null,
"id": string,
"jednom": string | null,
"kreirano": string,
"porodica_id": string,
"poruka": string,
"predlozio": string,
"predmet": string,
"razlog": string | null,
"reseno": string | null,
"resio": string | null,
"stanje": string,
"vrsta": string
            }
                          SetofOptions: {
        from: "*"
        to: "zahtev_kalendara"
        isOneToOne: true
        isSetofReturn: false
      } },
"moja_porodica":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"moja_pozivnica":
{ Args: Record<PropertyKey, never>; Returns: {
              "email": string,"iskoriscena": string,"istice": string
            }[]
                           },
"moja_stavka":
{ Args: { "p_id": string }; Returns: {
              "datum": string | null,
"hitno": boolean,
"id": string,
"izmenjeno": string,
"kreirano": string,
"naslov": string,
"oblast": string,
"odluka": string | null,
"opis": string,
"otvorio": string,
"porodica_id": string,
"stanje": string,
"vazno": boolean,
"zatvaranje_predlozio": string | null,
"zatvoreno": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "stavka"
        isOneToOne: true
        isSetofReturn: false
      } },
"moja_uloga":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"moje_brisanje":
{ Args: { "p_id": string }; Returns: {
              "dokument_id": string | null,
"id": string,
"kategorija": string,
"naziv": string,
"odgovoreno": string | null,
"odgovorio": string | null,
"porodica_id": string,
"predlozeno": string,
"predlozio": string,
"stanje": string,
"zavrseno": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "dokument_brisanje"
        isOneToOne: true
        isSetofReturn: false
      } },
"napravi_pozivnicu":
{ Args: { "p_email"?: string }; Returns: {
              "istice": string,"token": string
            }[]
                           },
"naziv_oblasti":
{ Args: { "k": string }; Returns: string
                           },
"nova_stavka":
{ Args: { "p_datum": string,"p_hitno": boolean,"p_naslov": string,"p_oblast": string,"p_opis": string,"p_vazno": boolean }; Returns: string
                           },
"obavestenja_za_slanje":
{ Args: { "p_rezim": string }; Returns: {
              "email": string,"hitno": boolean,"id": string,"kreirano": string,"naslov": string,"oznaka": string,"putanja": string,"tekst": string,"vrsta": string,"za_roditelja": string
            }[]
                           },
"obavezno":
{ Args: { "p_poruka": string,"p_tekst": string }; Returns: string
                           },
"obrisi_dokument":
{ Args: { "p_id": string }; Returns: undefined
                           },
"obrisi_karton":
{ Args: { "p_id": string }; Returns: undefined
                           },
"obrisi_nalog":
{ Args: Record<PropertyKey, never>; Returns: undefined
                           },
"obrisi_porodicu":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"odbij_trajno_brisanje":
{ Args: { "p_id": string }; Returns: undefined
                           },
"odbij_zahtev":
{ Args: { "p_id": string,"p_razlog": string }; Returns: undefined
                           },
"odbij_zatvaranje":
{ Args: { "p_id": string,"p_razlog": string }; Returns: undefined
                           },
"odgovori_na_stavku":
{ Args: { "p_id": string,"p_tekst": string }; Returns: undefined
                           },
"odustani_od_brisanja":
{ Args: Record<PropertyKey, never>; Returns: undefined
                           },
"opis_zahteva":
{ Args: { "z": Omit<Database["public"]['Tables']["zahtev_kalendara"]['Row'], Database["public"]['Tables']["zahtev_kalendara"]['ComputedFields']> }; Returns: string
                           },
"oznaci_posetu":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"oznaci_poslato":
{ Args: { "p_greska"?: string,"p_ids": (string)[] }; Returns: number
                           },
"oznaka_roditelja":
{ Args: { "p_korisnik": string }; Returns: string
                           },
"pogledaj_pozivnicu":
{ Args: { "p_token": string }; Returns: {
              "dete": string,"pozvao": string,"razlog": string,"uloga": string,"vazi": boolean
            }[]
                           },
"ponovo_otvori_stavku":
{ Args: { "p_id": string,"p_razlog": string }; Returns: undefined
                           },
"postavi_obavestenja":
{ Args: { "p_rezim": string }; Returns: undefined
                           },
"potvrdi_trajno_brisanje":
{ Args: { "p_id": string }; Returns: string
                           },
"potvrdi_zatvaranje":
{ Args: { "p_id": string }; Returns: undefined
                           },
"povuci_predlog_zatvaranja":
{ Args: { "p_id": string,"p_u_aktivno": boolean }; Returns: undefined
                           },
"povuci_trajno_brisanje":
{ Args: { "p_id": string }; Returns: undefined
                           },
"povuci_zahtev":
{ Args: { "p_id": string }; Returns: undefined
                           },
"pozovi_obavestenja":
{ Args: { "p_rezim": string }; Returns: undefined
                           },
"predlozi_dogadjaj":
{ Args: { "p_dogadjaj": Json,"p_dogadjaj_id": string,"p_jednom": string,"p_poruka": string,"p_vrsta": string }; Returns: string
                           },
"predlozi_kalendar":
{ Args: { "p_boravak_id": string,"p_boravci": Json,"p_poruka": string,"p_vrsta": string }; Returns: string
                           },
"predlozi_trajno_brisanje":
{ Args: { "p_dokument": string }; Returns: string
                           },
"predlozi_zatvaranje":
{ Args: { "p_id": string,"p_odluka": string }; Returns: undefined
                           },
"preklapanje_boravaka":
{ Args: { "p_izuzmi": string,"p_novi": Json,"p_porodica": string }; Returns: string
                           },
"prihvati_pozivnicu":
{ Args: { "p_token": string }; Returns: string
                           },
"prihvati_zahtev":
{ Args: { "p_id": string }; Returns: undefined
                           },
"prijavljen_sa_mfa":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"proveri_boravke":
{ Args: { "p_boravci": Json }; Returns: undefined
                           },
"proveri_dogadjaj":
{ Args: { "d": Json }; Returns: undefined
                           },
"proveri_dokument":
{ Args: { "p_kategorija": string,"p_napomena": string,"p_naziv": string }; Returns: undefined
                           },
"rok_tekst":
{ Args: { "d": string }; Returns: string
                           },
"sacuvaj_karton":
{ Args: { "p_detalji": Json,"p_grupa": string,"p_id": string,"p_naziv": string,"p_vrednost": string }; Returns: string
                           },
"sacuvaj_profil":
{ Args: { "p_adresa": string,"p_ime": string,"p_kontakt_email": string,"p_napomena": string,"p_telefon": string }; Returns: undefined
                           },
"sacuvaj_raspored":
{ Args: { "p_casovi": Json,"p_napomena": string,"p_slika": string,"p_tabela": Json }; Returns: undefined
                           },
"sada_lokalno":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"skrati":
{ Args: { "p_duzina"?: number,"p_tekst": string }; Returns: string
                           },
"sme_trajno_obrisati":
{ Args: { "p_putanja": string }; Returns: boolean
                           },
"upisi_dogadjaj":
{ Args: { "d": Json,"p_id": string,"p_porodica": string }; Returns: undefined
                           },
"vrati_dokument":
{ Args: { "p_id": string }; Returns: undefined
                           },
"zahtev_je_hitan":
{ Args: { "z": Omit<Database["public"]['Tables']["zahtev_kalendara"]['Row'], Database["public"]['Tables']["zahtev_kalendara"]['ComputedFields']> }; Returns: boolean
                           },
"zakazi_obavestenje":
{ Args: { "p_hitno": boolean,"p_naslov": string,"p_porodica": string,"p_putanja": string,"p_tekst": string,"p_vrsta": string,"p_za": string }; Returns: undefined
                           },
"zapisi_unos":
{ Args: { "p_stavka": Omit<Database["public"]['Tables']["stavka"]['Row'], Database["public"]['Tables']["stavka"]['ComputedFields']>,"p_tekst": string,"p_vrsta": string }; Returns: undefined
                           },
"zavrsi_trajno_brisanje":
{ Args: { "p_id": string }; Returns: undefined
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            
          }
        }
} as const
