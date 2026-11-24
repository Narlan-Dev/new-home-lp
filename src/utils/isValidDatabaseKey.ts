const DATABASE_KEY = /^[\w-]{1,128}$/;

export const isValidDatabaseKey = (key: string | undefined): key is string => key !== undefined && DATABASE_KEY.test(key);
