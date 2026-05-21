import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, StatusBar, Alert, Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
 
const STORAGE_KEY = '@shoplist_items';
const CATEGORIAS = ['geral', 'fruta', 'limpeza', 'bebida', 'laticínio', 'carne'];
const COR_CATEGORIA: Record<string, string> = {
  geral: '#6B7280', fruta: '#34D399', limpeza: '#60A5FA',
  bebida: '#FBBF24', 'laticínio': '#F472B6', carne: '#F87171',
};
 
type Item = { id: string; nome: string; categoria: string; comprado: boolean };
 
export default function Index() {
  const [itens, setItens] = useState<Item[]>([]);
  const [novoItem, setNovoItem] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('geral');
 
  useEffect(() => { carregarItens(); }, []);
  useEffect(() => { salvarItens(itens); }, [itens]);
 
  async function carregarItens() {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json) setItens(JSON.parse(json));
    } catch (e) { console.error(e); }
  }
 
  async function salvarItens(lista: Item[]) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch (e) { console.error(e); }
  }
 
  function adicionarItem() {
    const nome = novoItem.trim();
    if (!nome) return;
    setItens(prev => [{ id: Date.now().toString(), nome, categoria: categoriaSelecionada, comprado: false }, ...prev]);
    setNovoItem('');
  }
 
  function toggleComprado(id: string) {
    setItens(prev => prev.map(i => i.id === id ? { ...i, comprado: !i.comprado } : i));
  }
 
  function excluirItem(id: string) {
    setItens(prev => prev.filter(i => i.id !== id));
  }
 
  function limparLista() {
    if (Platform.OS === 'web') {
      if (window.confirm('Remover todos os itens?')) {
        setItens([]);
      }
    } else {
      Alert.alert('Limpar lista', 'Remover todos os itens?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Limpar tudo', style: 'destructive', onPress: () => setItens([]) },
      ]);
    }
  }
 
  const totalComprados = itens.filter(i => i.comprado).length;
  const totalPendentes = itens.length - totalComprados;
 
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#111118" />
 
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Lista de Compras</Text>
          <Text style={styles.headerSub}>
            {itens.length === 0 ? 'Nenhum item ainda' : `${totalPendentes} pendente${totalPendentes !== 1 ? 's' : ''} · ${totalComprados} concluído${totalComprados !== 1 ? 's' : ''}`}
          </Text>
        </View>
        {itens.length > 0 && (
          <View style={styles.progressCircle}>
            <Text style={styles.progressText}>
              {itens.length > 0 ? Math.round((totalComprados / itens.length) * 100) : 0}%
            </Text>
          </View>
        )}
      </View>
 
      {/* Formulário */}
      <View style={styles.form}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Adicionar item..."
            placeholderTextColor="#444"
            value={novoItem}
            onChangeText={setNovoItem}
            onSubmitEditing={adicionarItem}
            returnKeyType="done"
          />
          <TouchableOpacity style={styles.btnAdd} onPress={adicionarItem}>
            <Text style={styles.btnAddText}>+</Text>
          </TouchableOpacity>
        </View>
 
        {/* Categorias */}
        <View style={styles.categoriasRow}>
          {CATEGORIAS.map(cat => {
            const ativo = categoriaSelecionada === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategoriaSelecionada(cat)}
                style={[
                  styles.categoriaChip,
                  ativo && { backgroundColor: COR_CATEGORIA[cat] + '22', borderColor: COR_CATEGORIA[cat] },
                ]}
              >
                <View style={[styles.categoriaDot, { backgroundColor: COR_CATEGORIA[cat] }]} />
                <Text style={[styles.categoriaChipText, ativo && { color: COR_CATEGORIA[cat] }]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
 
      {/* Divisor */}
      {itens.length > 0 && <View style={styles.divider} />}
 
      {/* Lista */}
      <FlatList
        data={itens}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🛍️</Text>
            <Text style={styles.emptyText}>Sua lista está vazia</Text>
            <Text style={styles.emptySubtext}>Adicione itens acima para começar</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.itemCard, item.comprado && styles.itemCardComprado]}>
            {/* Checkbox */}
            <TouchableOpacity
              style={[styles.checkbox, item.comprado && { borderColor: COR_CATEGORIA[item.categoria], backgroundColor: COR_CATEGORIA[item.categoria] + '33' }]}
              onPress={() => toggleComprado(item.id)}
            >
              {item.comprado && (
                <Text style={[styles.checkboxCheck, { color: COR_CATEGORIA[item.categoria] }]}>✓</Text>
              )}
            </TouchableOpacity>
 
            {/* Info */}
            <View style={styles.itemInfo}>
              <Text style={[styles.itemNome, item.comprado && styles.itemNomeRiscado]}>
                {item.nome}
              </Text>
              <View style={styles.itemCategoriaRow}>
                <View style={[styles.categoriaDot, { backgroundColor: COR_CATEGORIA[item.categoria] }]} />
                <Text style={[styles.itemCategoria, { color: COR_CATEGORIA[item.categoria] }]}>
                  {item.categoria}
                </Text>
              </View>
            </View>
 
            {/* Excluir */}
            <TouchableOpacity style={styles.btnExcluir} onPress={() => excluirItem(item.id)}>
              <Text style={styles.btnExcluirText}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />
 
      {/* Rodapé */}
      {itens.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.btnLimpar} onPress={limparLista}>
            <Text style={styles.btnLimparText}>Limpar lista</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111118',
  },
 
  // Header
  header: {
    paddingTop: Platform.OS === 'android' ? 50 : 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#F9FAFB',
    letterSpacing: -0.5,
  },
  headerSub: {
    fontSize: 13,
    color: '#555',
    marginTop: 3,
  },
  progressCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: '#34D399',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#34D39911',
  },
  progressText: {
    color: '#34D399',
    fontSize: 12,
    fontWeight: '700',
  },
 
  // Formulário
  form: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#1C1C26',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: '#F9FAFB',
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#2A2A38',
  },
  btnAdd: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnAddText: {
    fontSize: 24,
    color: '#111118',
    fontWeight: '300',
    lineHeight: 28,
  },
  categoriasRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  categoriaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: '#2A2A38',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: 'transparent',
  },
  categoriaDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  categoriaChipText: {
    color: '#555',
    fontSize: 12,
  },
 
  // Divisor
  divider: {
    height: 1,
    backgroundColor: '#1C1C26',
    marginHorizontal: 20,
    marginBottom: 8,
  },
 
  // Lista
  lista: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 8,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 4,
  },
  emptyText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
  },
  emptySubtext: {
    color: '#2A2A38',
    fontSize: 13,
  },
 
  // Card item
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#1C1C26',
    gap: 12,
  },
  itemCardComprado: {
    opacity: 0.45,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#2A2A38',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCheck: {
    fontSize: 12,
    fontWeight: '700',
  },
  itemInfo: {
    flex: 1,
    gap: 3,
  },
  itemNome: {
    color: '#E5E7EB',
    fontSize: 15,
    fontWeight: '500',
  },
  itemNomeRiscado: {
    textDecorationLine: 'line-through',
    color: '#444',
  },
  itemCategoriaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  itemCategoria: {
    fontSize: 11,
  },
  btnExcluir: {
    padding: 6,
  },
  btnExcluirText: {
    color: '#2A2A38',
    fontSize: 14,
    fontWeight: '600',
  },
 
  // Footer
  footer: {
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'android' ? 20 : 34,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1C1C26',
  },
  btnLimpar: {
    paddingVertical: 13,
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2A2A38',
  },
  btnLimparText: {
    color: '#444',
    fontSize: 14,
  },
});