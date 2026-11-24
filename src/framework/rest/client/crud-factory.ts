import { isValidDatabaseKey } from 'utils/isValidDatabaseKey';
import { ApiError, HttpClient } from './http-client';

type Stored<Type> = Omit<Type, 'id'>;

const SERVER_TIMESTAMP = { '.sv': 'timestamp' } as const;

interface CrudOptions<Type> {
  compare?: (a: Type, b: Type) => number;
}

export function crudFactory<Type extends { id: string }, InputType extends object, UpdateType extends object = Partial<InputType>>(
  endpoint: string,
  { compare }: CrudOptions<Type> = {}
) {
  const withId = (id: string, stored: Stored<Type>) => ({ ...stored, id }) as unknown as Type;

  const pathOf = (id: string) => {
    if (!isValidDatabaseKey(id)) throw new ApiError('not-found', 'Identificador inválido');
    return `${endpoint}/${id}`;
  };

  const fromRecord = (stored: Record<string, Stored<Type>> | null | undefined): Type[] => {
    const list = Object.entries(stored ?? {}).map(([id, value]) => withId(id, value));
    return compare ? list.sort(compare) : list;
  };

  return {
    fromRecord,
    async all(): Promise<Type[]> {
      return fromRecord(await HttpClient.get<Record<string, Stored<Type>> | null>(endpoint));
    },
    async get({ id }: { id: string }): Promise<Type> {
      const stored = await HttpClient.get<Stored<Type> | null>(pathOf(id));
      if (!stored) throw new ApiError('not-found', 'Registro não encontrado');
      return withId(id, stored);
    },
    async create(data: InputType): Promise<{ id: string }> {
      const { name } = await HttpClient.post<{ name: string }>(endpoint, {
        ...data,
        createdAt: SERVER_TIMESTAMP,
        updatedAt: SERVER_TIMESTAMP
      });
      return { id: name };
    },
    async update({ id, ...input }: UpdateType & { id: string }): Promise<{ id: string }> {
      await HttpClient.patch(pathOf(id), { ...input, updatedAt: SERVER_TIMESTAMP });
      return { id };
    },
    async delete({ id }: { id: string }): Promise<boolean> {
      await HttpClient.delete(pathOf(id));
      return true;
    }
  };
}
