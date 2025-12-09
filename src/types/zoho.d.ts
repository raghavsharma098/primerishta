export interface ZohoSalesIQ {
  widgetcode: string;
  values: Records<string, unknown>;
  ready: () => void;
  floatwindow?: {
    visible: (action: "show" | "hide") => void;
    close: (callback: () => void) => void;
    minimize: (callback: () => void) => void;
  };
  floatbutton?: {
    visible: (action: "show" | "hide") => void;
    click: () => void;
  };
}

declare global {
  interface Window {
    ZPayments: new (config: ZohoPaymentConfig) => ZohoPaymentInstance;
    $zoho: {
      salesiq: ZohoSalesIQ;
    };
  }
}

export interface ZohoPaymentConfig {
  account_id: string;
  domain: string;
  otherOptions?: {
    api_key: string;
  };
}

export interface ZohoPaymentInstance {
  requestPaymentMethod: (options: {
    amount: string;
    currency_code: string;
    payments_session_id: string;
    currency_symbol?: string;
    business: string;
    description: string;
    invoice_number?: string;
    reference_number?: string;
    address: {
      name?: string;
      email?: string;
      phone?: string;
    };
  }) => Promise<{ message?: string; payment_id?: string; signature?: string }>;
  close: () => Promise<void>;
}

export {};
