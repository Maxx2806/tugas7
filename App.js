import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';

export default function App() {
  // 1. STATE MANAGEMENT
  const [tasks, setTasks] = useState([
    { id: '1', text: 'Mengerjakan tugas React Native', isDone: false },
    { id: '2', text: 'Mempelajari Flexbox & Hooks', isDone: true },
  ]);
  const [inputText, setInputText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [filterMode, setFilterMode] = useState('Semua');

  // 2. LOGIC & FITUR CRUD
  const handleAddTask = () => {
    if (inputText.trim() === '') {
      setErrorMessage('Bro, nama task nggak boleh kosong ya!');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      text: inputText,
      isDone: false,
    };

    setTasks([...tasks, newTask]);
    setInputText('');
    setErrorMessage('');
    Keyboard.dismiss(); // Menutup keyboard setelah submit
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleToggleDone = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, isDone: !task.isDone } : task
    ));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filterMode === 'Aktif') return !task.isDone;
    if (filterMode === 'Selesai') return task.isDone;
    return true;
  });

  const completedCount = tasks.filter(t => t.isDone).length;
  const totalCount = tasks.length;

  // 3. RENDER COMPONENTS
  const renderItem = ({ item }) => (
    <View style={styles.taskCard}>
      <TouchableOpacity 
        style={[styles.checkbox, item.isDone && styles.checkboxDone]} 
        onPress={() => handleToggleDone(item.id)}
      >
        {item.isDone && <Text style={styles.checkMark}>✓</Text>}
      </TouchableOpacity>
      
      <View style={styles.taskTextContainer}>
        <Text style={[styles.taskText, item.isDone && styles.taskTextDone]}>
          {item.text}
        </Text>
        {item.isDone && (
          <View style={styles.badgeDone}>
            <Text style={styles.badgeText}>Selesai</Text>
          </View>
        )}
      </View>

      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={() => handleDeleteTask(item.id)}
      >
        <Text style={styles.deleteButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* PERBAIKAN UTAMA: KeyboardAvoidingView diletakkan di sini 
        untuk membungkus seluruh konten kontainer utama aplikasi 
      */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20} // Memberikan kompensasi tinggi bar atas
      >
        
        {/* HEADER & COUNTER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>MyTaskList</Text>
          <Text style={styles.counterText}>
            {completedCount} task selesai dari {totalCount} total
          </Text>
        </View>

        {/* FILTER BUTTONS */}
        <View style={styles.filterContainer}>
          {['Semua', 'Aktif', 'Selesai'].map((mode) => (
            <TouchableOpacity
              key={mode}
              style={[styles.filterBtn, filterMode === mode && styles.filterBtnActive]}
              onPress={() => setFilterMode(mode)}
            >
              <Text style={[styles.filterBtnText, filterMode === mode && styles.filterBtnTextActive]}>
                {mode}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* LIST DINAMIS DENGAN FLATLIST */}
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Belum ada tugas di kategori ini. Santai dulu Bro! ☕</Text>
            </View>
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        {/* INPUT SECTION (Sudah tidak dibungkus KeyboardAvoidingView mandiri lagi) */}
        <View style={styles.inputSection}>
          {errorMessage !== '' && (
            <Text style={styles.errorText}>{errorMessage}</Text>
          )}
          
          <View style={styles.inputRow}>
            <TextInput
              style={[styles.input, errorMessage !== '' && styles.inputErrorBorder]}
              placeholder="Tambahkan tugas baru..."
              placeholderTextColor="#888"
              value={inputText}
              onChangeText={(text) => {
                setInputText(text);
                setErrorMessage('');
              }}
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const SafeAreaView = ({ children, style }) => <View style={style}>{children}</View>;

// 4. STYLING DENGAN STYLESHEET
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#121212',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40, // Menjaga komponen dari status bar atas
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  counterText: {
    fontSize: 14,
    color: '#4CAF50',
    marginTop: 4,
    fontWeight: '600',
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 4,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  filterBtnActive: {
    backgroundColor: '#333333',
  },
  filterBtnText: {
    color: '#888888',
    fontWeight: '600',
    fontSize: 14,
  },
  filterBtnTextActive: {
    color: '#ffffff',
  },
  listContent: {
    paddingBottom: 20,
    flexGrow: 1,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#555',
    borderRadius: 6,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxDone: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  checkMark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  taskTextContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  taskText: {
    fontSize: 16,
    color: '#E0E0E0',
    marginBottom: 4,
  },
  taskTextDone: {
    color: '#888888',
    textDecorationLine: 'line-through',
  },
  badgeDone: {
    backgroundColor: '#4CAF5020',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    color: '#4CAF50',
    fontSize: 10,
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
  deleteButtonText: {
    color: '#FF5252',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
  },
  inputSection: {
    paddingVertical: 16,
    backgroundColor: '#121212',
  },
  errorText: {
    color: '#FF5252',
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 4,
  },
  inputRow: {
    flexDirection: 'row',
  },
  input: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    color: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  inputErrorBorder: {
    borderColor: '#FF5252',
  },
  addButton: {
    backgroundColor: '#007BFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    height: 50,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});