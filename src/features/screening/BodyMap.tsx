import { useState } from 'react';
import { Pressable, View } from 'react-native';
import type { Api } from '@/src/api/types';
import { AppText, Button, Card, useColors } from '@/src/ui';
import { sides, type Figure, type Side, type Viewpoint } from './regions';
import silhouettes from './silhuetas.json';
import { MapZoom } from './MapZoom';
import { FigureView, type Mark } from './FigureView';

function Choices<T extends string>({
  options,
  value,
  choose,
}: {
  options: Record<T, string>;
  value: T;
  choose: (key: T) => void;
}) {
  const c = useColors();
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 4,
        backgroundColor: c.muted,
        borderRadius: 12,
        padding: 4,
      }}
    >
      {(Object.keys(options) as T[]).map((key) => (
        <Pressable
          key={key}
          accessibilityRole="button"
          accessibilityState={{ selected: value === key }}
          onPress={() => choose(key)}
          style={{
            flexGrow: 1,
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 44,
            paddingHorizontal: 7,
            borderRadius: 9,
            backgroundColor: value === key ? c.surface : 'transparent',
          }}
        >
          <AppText
            color={value === key ? c.primary : c.sub}
            size={13}
            weight="semibold"
          >
            {options[key]}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}

export function RegionPicker({
  question,
  disabled,
  onSelect,
  onMoving,
}: {
  question: Api['PerguntaTriagem'];
  disabled: boolean;
  onSelect: (value: string, side: Side, figure: Figure) => void;
  onMoving: (moving: boolean) => void;
}) {
  const c = useColors();
  const [figure, setFigure] = useState<Figure>(question.figura ?? 'masculino');
  const [view, setView] = useState<Viewpoint | 'Lista'>('Frente');
  const [mark, setMark] = useState<Mark>();
  const selected = question.opcoes.find((o) => o.valor === mark?.region);
  return (
    <View style={{ gap: 10 }}>
      <Choices
        options={{ masculino: 'Masculino', feminino: 'Feminino' }}
        value={figure}
        choose={setFigure}
      />
      <Choices
        options={{ Frente: 'Frente', Costas: 'Costas', Lista: 'Lista' }}
        value={view}
        choose={setView}
      />
      {view === 'Lista' ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {question.opcoes.map((o) => (
            <Button
              key={o.valor}
              title={o.rotulo}
              variant="secondary"
              disabled={disabled}
              onPress={() => {
                const front = silhouettes[`${figure}Frente`].regioes.some(
                  (part) => part.id === o.valor,
                );
                setView(front ? 'Frente' : 'Costas');
                setMark({ region: o.valor, side: 'centro' });
              }}
            />
          ))}
        </View>
      ) : (
        <>
          <MapZoom
            key={figure + view}
            figure={figure}
            view={view}
            mark={mark}
            onMoving={onMoving}
            onSelect={disabled ? undefined : setMark}
          />
          {mark && selected ? (
            <>
              <AppText accessibilityLiveRegion="polite" weight="bold" size={17}>
                {selected.rotulo} · {sides[mark.side]}
              </AppText>
              <Choices
                options={sides}
                value={mark.side}
                choose={(side) => setMark({ ...mark, side })}
              />
              <Button
                title="Confirmar região"
                disabled={disabled}
                onPress={() => onSelect(mark.region, mark.side, figure)}
              />
            </>
          ) : (
            <AppText color={c.sub} style={{ textAlign: 'center' }}>
              Toque para marcar. Arraste com o zoom ativo.
            </AppText>
          )}
        </>
      )}
    </View>
  );
}

export function RegionSummary({
  point,
  figure,
}: {
  point: Api['PontoTriagem'];
  figure: Figure;
}) {
  const c = useColors();
  const mark = { region: point.regiao, side: point.lado };
  return (
    <Card style={{ gap: 6 }}>
      {point.regiao !== 'outro' && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <FigureView figure={figure} view="Frente" mark={mark} small />
          <FigureView figure={figure} view="Costas" mark={mark} small />
        </View>
      )}
      <AppText weight="bold" size={16}>
        {point.local} · {sides[point.lado]}
      </AppText>
      <AppText color={c.sub}>
        {point.sensacao} · {point.intensidade} · {point.momento}
      </AppText>
    </Card>
  );
}
