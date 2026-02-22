export interface DadataCompany {
  value: string;
  unrestricted_value: string;
  data: DadataCompanyData;
}

export interface DadataCompanyData {
  inn: string;
  kpp: string;
  ogrn: string;
  type: 'LEGAL' | 'INDIVIDUAL';
  name: {
    full_with_opf: string;
    short_with_opf: string;
    full: string;
    short: string;
  };
  address: {
    value: string;
    unrestricted_value: string;
  };
  management?: {
    name: string;
    post: string;
  };
  opf: {
    full: string;
    short: string;
  };
  okved?: string;
}

export interface DadataSuggestResponse {
  suggestions: DadataCompany[];
}
