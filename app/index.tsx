import { Ionicons } from '@expo/vector-icons';
import { Checkbox } from "expo-checkbox";
import { FlatList, Image, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

    const todoData = [
      {
        id: 1,
        title:"Todo 1",
        isDone:true,
      },
      {
        id: 2,
        title:"Todo 2",
        isDone:false,
      },
      {
        id: 3,
        title:"Todo 3",
        isDone:false,
      },
      {
        id: 4,
        title:"Todo 4",
        isDone:true,
      },
      {
        id: 5,
        title:"Todo 5",
        isDone:false,
      },
    ];

    return (

    <SafeAreaView style = {styles.container} >
      <View style = {styles.header}>
        <TouchableOpacity onPress={() => {alert("Menu clicked")}}>
          < Ionicons name="menu" size={30} color={'#333'}/>
        </TouchableOpacity>
        <TouchableOpacity onPress={() =>{alert("Image clicked")}}>
          <Image source={{uri:'https://us2.dh-cdn.net/uploads/db5587/optimized/3X/f/1/f110857e650c9e372f3cb26ea18a4cdf6e9607b1_2_666x500.jpeg'}}
               style ={{height:50, width:50, borderRadius:20}}
          />
        </TouchableOpacity>
     </View>

        <View style={styles.searchBar}>
           <Ionicons name="search" size={24} color={'#333'} />
           <TextInput placeholder='Search here' 
           style={styles.searchInput} 
           clearButtonMode="always"
           />
           
        </View>

      <FlatList 
        data={todoData} 
        keyExtractor={(item) => item.id.toString() }
        renderItem={({item}) =>(
         <View style={styles.todoContainer}>
           <View style={styles.todoInfoContainer}>
             <Checkbox value={item.isDone} 
                      color={item.isDone ? "#4630EB": undefined} 
                      />
             <Text style={[styles.todoText, item.isDone && {textDecorationLine: "line-through"}]}>{item.title}</Text>
            </View>

            <TouchableOpacity onPress={()=>{alert('Deleted ' + item.id)}}>
            <Ionicons name="trash" size={24} color={'red'}/>
            </TouchableOpacity>
         </View>
       ) }
      />

      <KeyboardAvoidingView 
         keyboardVerticalOffset={5} 
         behavior='padding' 
         style={styles.footer}>
        <TextInput style={styles.newTodoInput} placeholder='Add new ToDo'/>
          <TouchableOpacity style={styles.addButton} onPress={() =>{}} >
            <Ionicons name='add' size={34} color={'#fff'} />
          </TouchableOpacity>

      </KeyboardAvoidingView>
     </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container:{
        flex: 1,
        paddingHorizontal:10, 
        backgroundColor:'#c7c0c0ff',
  },
  header:{
    marginTop:10,
    marginBottom:20,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
  },
  searchBar:{
    backgroundColor:'#fff',
    flexDirection:'row',
    padding:16,
    borderRadius:10,
    marginBottom:10,
    gap:15, 
    alignItems:'center',
  },
  searchInput:{
    flex:1,
    fontSize:16,
    color:'#333',
  },
  todoContainer:{
    backgroundColor:'#fff',
    padding:16,
    borderRadius:10,
    marginBottom:20,
    flexDirection:'row',
    justifyContent:'space-between'
  },
  todoInfoContainer:{
    flexDirection:'row',
    gap:10,
    alignItems:"center",
  },
  todoText:{
    fontSize:16,
    color:'#333',
  },
  footer:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    

  },
  newTodoInput:{
    fontSize:20,
    flex:1,
    backgroundColor:'#fff',
    borderRadius:5,
    color:'#333',
    marginRight:10,
  },
  addButton:{
    backgroundColor:'#4630EB',
    padding: 8,
    borderRadius:10,
  }
})
