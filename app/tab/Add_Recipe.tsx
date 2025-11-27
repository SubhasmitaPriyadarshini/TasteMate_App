// import React, { useState, useRef } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   TextInput,
//   Alert,
//   Modal,
//   Switch,
//   Platform,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import * as ImagePicker from 'expo-image-picker';
// import Colors from "@/Constants/Color";

// interface RecipeStep {
//   id: string;
//   instruction: string;
//   image?: string;
// }

// interface Ingredient {
//   id: string;
//   name: string;
//   quantity: string;
//   unit: string;
// }

// const Add = () => {
//   const [activeTab, setActiveTab] = useState("create");
//   const [drafts, setDrafts] = useState<any[]>([]);
//   const [showGuidelines, setShowGuidelines] = useState(false);

//   // Recipe Form State
//   const [recipeData, setRecipeData] = useState({
//     title: "",
//     description: "",
//     prepTime: "",
//     cookTime: "",
//     servings: "",
//     difficulty: "Easy",
//     category: "",
//     cuisine: "",
//     images: [] as string[],
//     ingredients: [] as Ingredient[],
//     steps: [] as RecipeStep[],
//     tags: [] as string[],
//     isVegetarian: false,
//     isVegan: false,
//     isGlutenFree: false,
//   });

//   const [currentIngredient, setCurrentIngredient] = useState({
//     name: "",
//     quantity: "",
//     unit: "",
//   });

//   const [currentStep, setCurrentStep] = useState("");
//   const [currentTag, setCurrentTag] = useState("");

//   // Refs for auto-focus
//   const ingredientNameRef = useRef<TextInput>(null);
//   const stepInputRef = useRef<TextInput>(null);
//   const tagInputRef = useRef<TextInput>(null);

//   // Image Picker
//   const pickImage = async () => {
//     const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

//     if (status !== 'granted') {
//       Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//       return;
//     }

//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: true,
//       aspect: [4, 3],
//       quality: 0.8,
//     });

//     if (!result.canceled && result.assets[0].uri) {
//       setRecipeData(prev => ({
//         ...prev,
//         images: [...prev.images, result.assets[0].uri]
//       }));
//     }
//   };

//   const removeImage = (index: number) => {
//     setRecipeData(prev => ({
//       ...prev,
//       images: prev.images.filter((_, i) => i !== index)
//     }));
//   };

//   // Ingredient Management
//   const addIngredient = () => {
//     if (currentIngredient.name.trim() && currentIngredient.quantity.trim()) {
//       const newIngredient: Ingredient = {
//         id: Date.now().toString(),
//         name: currentIngredient.name.trim(),
//         quantity: currentIngredient.quantity.trim(),
//         unit: currentIngredient.unit.trim() || "unit",
//       };

//       setRecipeData(prev => ({
//         ...prev,
//         ingredients: [...prev.ingredients, newIngredient]
//       }));

//       setCurrentIngredient({ name: "", quantity: "", unit: "" });
//       ingredientNameRef.current?.focus();
//     }
//   };

//   const removeIngredient = (id: string) => {
//     setRecipeData(prev => ({
//       ...prev,
//       ingredients: prev.ingredients.filter(ing => ing.id !== id)
//     }));
//   };

//   // Step Management
//   const addStep = () => {
//     if (currentStep.trim()) {
//       const newStep: RecipeStep = {
//         id: Date.now().toString(),
//         instruction: currentStep.trim(),
//       };

//       setRecipeData(prev => ({
//         ...prev,
//         steps: [...prev.steps, newStep]
//       }));

//       setCurrentStep("");
//       stepInputRef.current?.focus();
//     }
//   };

//   const removeStep = (id: string) => {
//     setRecipeData(prev => ({
//       ...prev,
//       steps: prev.steps.filter(step => step.id !== id)
//     }));
//   };

//   // Tag Management
//   const addTag = () => {
//     if (currentTag.trim() && !recipeData.tags.includes(currentTag.trim())) {
//       setRecipeData(prev => ({
//         ...prev,
//         tags: [...prev.tags, currentTag.trim()]
//       }));
//       setCurrentTag("");
//       tagInputRef.current?.focus();
//     }
//   };

//   const removeTag = (tag: string) => {
//     setRecipeData(prev => ({
//       ...prev,
//       tags: prev.tags.filter(t => t !== tag)
//     }));
//   };

//   // Save Draft
//   const saveDraft = () => {
//     if (!recipeData.title.trim()) {
//       Alert.alert("Missing Title", "Please add a recipe title before saving.");
//       return;
//     }

//     const newDraft = {
//       id: Date.now().toString(),
//       ...recipeData,
//       savedAt: new Date().toISOString(),
//     };

//     setDrafts(prev => [newDraft, ...prev]);
//     resetForm();
//     Alert.alert("Draft Saved", "Your recipe has been saved to drafts.");
//   };

//   // Publish Recipe
//   const publishRecipe = () => {
//     if (!recipeData.title.trim()) {
//       Alert.alert("Missing Title", "Please add a recipe title.");
//       return;
//     }
//     if (recipeData.ingredients.length === 0) {
//       Alert.alert("Missing Ingredients", "Please add at least one ingredient.");
//       return;
//     }
//     if (recipeData.steps.length === 0) {
//       Alert.alert("Missing Instructions", "Please add cooking instructions.");
//       return;
//     }

//     Alert.alert(
//       "Publish Recipe",
//       "Are you ready to share your recipe with the TasteMate community?",
//       [
//         { text: "Cancel", style: "cancel" },
//         { 
//           text: "Publish", 
//           style: "default",
//           onPress: () => {
//             resetForm();
//             Alert.alert("Success!", "Your recipe has been published to the community!");
//           }
//         },
//       ]
//     );
//   };

//   // Load Draft
//   const loadDraft = (draft: any) => {
//     setRecipeData(draft);
//     setActiveTab("create");
//     Alert.alert("Draft Loaded", "Your draft has been loaded. You can continue editing.");
//   };

//   // Delete Draft
//   const deleteDraft = (draftId: string) => {
//     Alert.alert(
//       "Delete Draft",
//       "Are you sure you want to delete this draft?",
//       [
//         { text: "Cancel", style: "cancel" },
//         { 
//           text: "Delete", 
//           style: "destructive",
//           onPress: () => {
//             setDrafts(prev => prev.filter(draft => draft.id !== draftId));
//             Alert.alert("Deleted", "Draft has been deleted.");
//           }
//         },
//       ]
//     );
//   };

//   // Reset Form
//   const resetForm = () => {
//     setRecipeData({
//       title: "",
//       description: "",
//       prepTime: "",
//       cookTime: "",
//       servings: "",
//       difficulty: "Easy",
//       category: "",
//       cuisine: "",
//       images: [],
//       ingredients: [],
//       steps: [],
//       tags: [],
//       isVegetarian: false,
//       isVegan: false,
//       isGlutenFree: false,
//     });
//     setCurrentIngredient({ name: "", quantity: "", unit: "" });
//     setCurrentStep("");
//     setCurrentTag("");
//   };

//   // Community Guidelines
//   const communityGuidelines = [
//     "Use clear, high-quality photos of your finished dish",
//     "Provide accurate measurements and cooking times",
//     "Write step-by-step instructions that are easy to follow",
//     "Tag your recipes appropriately with relevant categories",
//     "Be respectful and avoid inappropriate content",
//     "Ensure recipes are original or properly attributed",
//     "Include dietary information where applicable",
//   ];

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.title}>Create Recipe</Text>
//         <Text style={styles.subtitle}>Share your culinary creations with the community</Text>
//       </View>

//       {/* Tab Navigation */}
//       <View style={styles.tabContainer}>
//         <TouchableOpacity 
//           style={[styles.tab, activeTab === "create" && styles.activeTab]}
//           onPress={() => setActiveTab("create")}
//         >
//           <Ionicons 
//             name="create-outline" 
//             size={20} 
//             color={activeTab === "create" ? Colors.Background : Colors.Text} 
//           />
//           <Text style={[styles.tabText, activeTab === "create" && styles.activeTabText]}>
//             Create
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity 
//           style={[styles.tab, activeTab === "drafts" && styles.activeTab]}
//           onPress={() => setActiveTab("drafts")}
//         >
//           <Ionicons 
//             name="document-text-outline" 
//             size={20} 
//             color={activeTab === "drafts" ? Colors.Background : Colors.Text} 
//           />
//           <Text style={[styles.tabText, activeTab === "drafts" && styles.activeTabText]}>
//             Drafts ({drafts.length})
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {activeTab === "create" ? (
//         <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
//           {/* Basic Information */}
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>📝 Basic Information</Text>

//             <TextInput
//               style={styles.input}
//               placeholder="Recipe Title *"
//               placeholderTextColor={Colors.Text + "60"}
//               value={recipeData.title}
//               onChangeText={(text) => setRecipeData(prev => ({ ...prev, title: text }))}
//             />

//             <TextInput
//               style={[styles.input, styles.textArea]}
//               placeholder="Description (what makes this recipe special?)"
//               placeholderTextColor={Colors.Text + "60"}
//               value={recipeData.description}
//               onChangeText={(text) => setRecipeData(prev => ({ ...prev, description: text }))}
//               multiline
//               numberOfLines={3}
//             />

//             <View style={styles.row}>
//               <View style={styles.halfInput}>
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Prep Time (mins)"
//                   placeholderTextColor={Colors.Text + "60"}
//                   value={recipeData.prepTime}
//                   onChangeText={(text) => setRecipeData(prev => ({ ...prev, prepTime: text }))}
//                   keyboardType="numeric"
//                 />
//               </View>
//               <View style={styles.halfInput}>
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Cook Time (mins)"
//                   placeholderTextColor={Colors.Text + "60"}
//                   value={recipeData.cookTime}
//                   onChangeText={(text) => setRecipeData(prev => ({ ...prev, cookTime: text }))}
//                   keyboardType="numeric"
//                 />
//               </View>
//             </View>

//             <View style={styles.row}>
//               <View style={styles.halfInput}>
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Servings"
//                   placeholderTextColor={Colors.Text + "60"}
//                   value={recipeData.servings}
//                   onChangeText={(text) => setRecipeData(prev => ({ ...prev, servings: text }))}
//                   keyboardType="numeric"
//                 />
//               </View>
//               <View style={styles.halfInput}>
//                 <View style={styles.picker}>
//                   <Text style={styles.pickerLabel}>
//                     Difficulty: {recipeData.difficulty}
//                   </Text>
//                   <View style={styles.difficultyOptions}>
//                     {["Easy", "Medium", "Hard"].map((level) => (
//                       <TouchableOpacity
//                         key={level}
//                         style={[
//                           styles.difficultyOption,
//                           recipeData.difficulty === level && styles.selectedDifficulty,
//                         ]}
//                         onPress={() => setRecipeData(prev => ({ ...prev, difficulty: level }))}
//                       >
//                         <Text style={[
//                           styles.difficultyText,
//                           recipeData.difficulty === level && styles.selectedDifficultyText,
//                         ]}>
//                           {level}
//                         </Text>
//                       </TouchableOpacity>
//                     ))}
//                   </View>
//                 </View>
//               </View>
//             </View>
//           </View>

//           {/* Dietary Preferences */}
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>🥗 Dietary Information</Text>
//             <View style={styles.dietaryContainer}>
//               <View style={styles.dietaryOption}>
//                 <Text style={styles.dietaryText}>Vegetarian</Text>
//                 <Switch
//                   value={recipeData.isVegetarian}
//                   onValueChange={(value) => setRecipeData(prev => ({ ...prev, isVegetarian: value }))}
//                   trackColor={{ false: `${Colors.Text}20`, true: Colors.Primary }}
//                 />
//               </View>
//               <View style={styles.dietaryOption}>
//                 <Text style={styles.dietaryText}>Vegan</Text>
//                 <Switch
//                   value={recipeData.isVegan}
//                   onValueChange={(value) => setRecipeData(prev => ({ ...prev, isVegan: value }))}
//                   trackColor={{ false: `${Colors.Text}20`, true: Colors.Primary }}
//                 />
//               </View>
//               <View style={styles.dietaryOption}>
//                 <Text style={styles.dietaryText}>Gluten-Free</Text>
//                 <Switch
//                   value={recipeData.isGlutenFree}
//                   onValueChange={(value) => setRecipeData(prev => ({ ...prev, isGlutenFree: value }))}
//                   trackColor={{ false: `${Colors.Text}20`, true: Colors.Primary }}
//                 />
//               </View>
//             </View>
//           </View>

//           {/* Recipe Images */}
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>📸 Recipe Photos</Text>
//             <Text style={styles.sectionSubtitle}>Add photos of your finished dish</Text>

//             <View style={styles.imagesContainer}>
//               {recipeData.images.map((image, index) => (
//                 <View key={index} style={styles.imageWrapper}>
//                   <Image source={{ uri: image }} style={styles.recipeImage} />
//                   <TouchableOpacity 
//                     style={styles.removeImageBtn}
//                     onPress={() => removeImage(index)}
//                   >
//                     <Ionicons name="close-circle" size={20} color="#FF6B6B" />
//                   </TouchableOpacity>
//                 </View>
//               ))}

//               {recipeData.images.length < 5 && (
//                 <TouchableOpacity style={styles.addImageBtn} onPress={pickImage}>
//                   <Ionicons name="camera-outline" size={32} color={Colors.Primary} />
//                   <Text style={styles.addImageText}>Add Photo</Text>
//                 </TouchableOpacity>
//               )}
//             </View>
//           </View>

//           {/* Ingredients */}
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>🥕 Ingredients</Text>

//             <View style={styles.ingredientInputContainer}>
//               <View style={styles.ingredientRow}>
//                 <TextInput
//                   ref={ingredientNameRef}
//                   style={[styles.input, styles.ingredientInput]}
//                   placeholder="Ingredient name"
//                   placeholderTextColor={Colors.Text + "60"}
//                   value={currentIngredient.name}
//                   onChangeText={(text) => setCurrentIngredient(prev => ({ ...prev, name: text }))}
//                 />
//                 <TextInput
//                   style={[styles.input, styles.quantityInput]}
//                   placeholder="Qty"
//                   placeholderTextColor={Colors.Text + "60"}
//                   value={currentIngredient.quantity}
//                   onChangeText={(text) => setCurrentIngredient(prev => ({ ...prev, quantity: text }))}
//                 />
//                 <TextInput
//                   style={[styles.input, styles.unitInput]}
//                   placeholder="Unit"
//                   placeholderTextColor={Colors.Text + "60"}
//                   value={currentIngredient.unit}
//                   onChangeText={(text) => setCurrentIngredient(prev => ({ ...prev, unit: text }))}
//                 />
//               </View>
//               <TouchableOpacity style={styles.addButton} onPress={addIngredient}>
//                 <Ionicons name="add" size={20} color={Colors.Background} />
//               </TouchableOpacity>
//             </View>

//             {/* Ingredients List */}
//             {recipeData.ingredients.map((ingredient) => (
//               <View key={ingredient.id} style={styles.ingredientItem}>
//                 <View style={styles.ingredientInfo}>
//                   <Text style={styles.ingredientName}>{ingredient.name}</Text>
//                   <Text style={styles.ingredientQuantity}>
//                     {ingredient.quantity} {ingredient.unit}
//                   </Text>
//                 </View>
//                 <TouchableOpacity onPress={() => removeIngredient(ingredient.id)}>
//                   <Ionicons name="trash-outline" size={18} color="#FF6B6B" />
//                 </TouchableOpacity>
//               </View>
//             ))}
//           </View>

//           {/* Cooking Steps */}
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>👨‍🍳 Cooking Instructions</Text>

//             <View style={styles.stepInputContainer}>
//               <TextInput
//                 ref={stepInputRef}
//                 style={[styles.input, styles.textArea]}
//                 placeholder="Add a step (e.g., 'Chop the onions finely')"
//                 placeholderTextColor={Colors.Text + "60"}
//                 value={currentStep}
//                 onChangeText={setCurrentStep}
//                 multiline
//                 numberOfLines={2}
//               />
//               <TouchableOpacity style={styles.addButton} onPress={addStep}>
//                 <Ionicons name="add" size={20} color={Colors.Background} />
//               </TouchableOpacity>
//             </View>

//             {/* Steps List */}
//             {recipeData.steps.map((step, index) => (
//               <View key={step.id} style={styles.stepItem}>
//                 <View style={styles.stepNumber}>
//                   <Text style={styles.stepNumberText}>{index + 1}</Text>
//                 </View>
//                 <View style={styles.stepContent}>
//                   <Text style={styles.stepText}>{step.instruction}</Text>
//                 </View>
//                 <TouchableOpacity onPress={() => removeStep(step.id)}>
//                   <Ionicons name="trash-outline" size={18} color="#FF6B6B" />
//                 </TouchableOpacity>
//               </View>
//             ))}
//           </View>

//           {/* Tags */}
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>🏷️ Tags & Categories</Text>

//             <View style={styles.tagInputContainer}>
//               <TextInput
//                 ref={tagInputRef}
//                 style={styles.input}
//                 placeholder="Add tags (e.g., spicy, quick, healthy)"
//                 placeholderTextColor={Colors.Text + "60"}
//                 value={currentTag}
//                 onChangeText={setCurrentTag}
//                 onSubmitEditing={addTag}
//               />
//               <TouchableOpacity style={styles.addButton} onPress={addTag}>
//                 <Ionicons name="add" size={20} color={Colors.Background} />
//               </TouchableOpacity>
//             </View>

//             <View style={styles.tagsContainer}>
//               {recipeData.tags.map((tag, index) => (
//                 <View key={index} style={styles.tag}>
//                   <Text style={styles.tagText}>{tag}</Text>
//                   <TouchableOpacity onPress={() => removeTag(tag)}>
//                     <Ionicons name="close" size={16} color={Colors.Background} />
//                   </TouchableOpacity>
//                 </View>
//               ))}
//             </View>
//           </View>

//           {/* Action Buttons */}
//           <View style={styles.actionButtons}>
//             <TouchableOpacity 
//               style={[styles.actionButton, styles.draftButton]}
//               onPress={saveDraft}
//             >
//               <Ionicons name="save-outline" size={20} color={Colors.Primary} />
//               <Text style={styles.draftButtonText}>Save Draft</Text>
//             </TouchableOpacity>

//             <TouchableOpacity 
//               style={[styles.actionButton, styles.publishButton]}
//               onPress={publishRecipe}
//             >
//               <Ionicons name="rocket-outline" size={20} color={Colors.Background} />
//               <Text style={styles.publishButtonText}>Publish Recipe</Text>
//             </TouchableOpacity>
//           </View>

//           {/* Guidelines Link */}
//           <TouchableOpacity 
//             style={styles.guidelinesLink}
//             onPress={() => setShowGuidelines(true)}
//           >
//             <Ionicons name="information-circle-outline" size={16} color={Colors.Primary} />
//             <Text style={styles.guidelinesLinkText}>Community Guidelines</Text>
//           </TouchableOpacity>

//           <View style={styles.bottomSpacer} />
//         </ScrollView>
//       ) : (
//         // Drafts Tab
//         <ScrollView style={styles.draftsContainer} showsVerticalScrollIndicator={false}>
//           {drafts.length === 0 ? (
//             <View style={styles.emptyDrafts}>
//               <Ionicons name="document-text-outline" size={64} color={`${Colors.Text}30`} />
//               <Text style={styles.emptyDraftsTitle}>No Drafts Yet</Text>
//               <Text style={styles.emptyDraftsText}>
//                 Your saved recipe drafts will appear here
//               </Text>
//             </View>
//           ) : (
//             drafts.map((draft) => (
//               <TouchableOpacity 
//                 key={draft.id} 
//                 style={styles.draftCard}
//                 onPress={() => loadDraft(draft)}
//               >
//                 <View style={styles.draftHeader}>
//                   <Text style={styles.draftTitle}>{draft.title || "Untitled Recipe"}</Text>
//                   <TouchableOpacity onPress={() => deleteDraft(draft.id)}>
//                     <Ionicons name="trash-outline" size={18} color="#FF6B6B" />
//                   </TouchableOpacity>
//                 </View>
//                 <Text style={styles.draftPreview}>
//                   {draft.ingredients.length} ingredients • {draft.steps.length} steps
//                 </Text>
//                 <Text style={styles.draftDate}>
//                   Saved {new Date(draft.savedAt).toLocaleDateString()}
//                 </Text>
//               </TouchableOpacity>
//             ))
//           )}
//         </ScrollView>
//       )}

//       {/* Community Guidelines Modal */}
//       <Modal
//         visible={showGuidelines}
//         animationType="slide"
//         presentationStyle="pageSheet"
//       >
//         <View style={styles.modalContainer}>
//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>Community Guidelines</Text>
//             <TouchableOpacity onPress={() => setShowGuidelines(false)}>
//               <Ionicons name="close" size={24} color={Colors.Text} />
//             </TouchableOpacity>
//           </View>

//           <ScrollView style={styles.guidelinesContent}>
//             <Text style={styles.guidelinesIntro}>
//               Help us maintain a high-quality recipe community by following these guidelines:
//             </Text>

//             {communityGuidelines.map((guideline, index) => (
//               <View key={index} style={styles.guidelineItem}>
//                 <View style={styles.guidelineNumber}>
//                   <Text style={styles.guidelineNumberText}>{index + 1}</Text>
//                 </View>
//                 <Text style={styles.guidelineText}>{guideline}</Text>
//               </View>
//             ))}

//             <View style={styles.tipsSection}>
//               <Text style={styles.tipsTitle}>💡 Tips for Great Recipes:</Text>
//               <Text style={styles.tip}>• Use specific measurements (cups, grams, etc.)</Text>
//               <Text style={styles.tip}>• Include cooking tips and variations</Text>
//               <Text style={styles.tip}>• Be descriptive in your instructions</Text>
//               <Text style={styles.tip}>• Test your recipe before sharing</Text>
//             </View>
//           </ScrollView>

//           <TouchableOpacity 
//             style={styles.gotItButton}
//             onPress={() => setShowGuidelines(false)}
//           >
//             <Text style={styles.gotItButtonText}>Got It!</Text>
//           </TouchableOpacity>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.Background,
//   },
//   header: {
//     paddingHorizontal: 20,
//     paddingTop: 20,
//     paddingBottom: 16,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     color: Colors.Text,
//     marginBottom: 6,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: Colors.Text,
//     opacity: 0.7,
//     lineHeight: 22,
//   },
//   tabContainer: {
//     flexDirection: "row",
//     paddingHorizontal: 20,
//     marginBottom: 16,
//   },
//   tab: {
//     flex: 1,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 12,
//     borderRadius: 12,
//     backgroundColor: `${Colors.Text}08`,
//     marginRight: 12,
//   },
//   activeTab: {
//     backgroundColor: Colors.Primary,
//   },
//   tabText: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: Colors.Text,
//     marginLeft: 8,
//   },
//   activeTabText: {
//     color: Colors.Background,
//   },
//   formContainer: {
//     flex: 1,
//   },
//   draftsContainer: {
//     flex: 1,
//     paddingHorizontal: 20,
//   },
//   section: {
//     backgroundColor: Colors.Background,
//     marginHorizontal: 20,
//     marginBottom: 24,
//     padding: 20,
//     borderRadius: 16,
//     borderWidth: 1.5,
//     borderColor: `${Colors.Text}10`,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: Colors.Text,
//     marginBottom: 8,
//   },
//   sectionSubtitle: {
//     fontSize: 14,
//     color: Colors.Text,
//     opacity: 0.7,
//     marginBottom: 16,
//   },
//   input: {
//     backgroundColor: `${Colors.Text}05`,
//     borderWidth: 1.5,
//     borderColor: `${Colors.Text}15`,
//     borderRadius: 12,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     fontSize: 16,
//     color: Colors.Text,
//     marginBottom: 12,
//     width:"80%"
//   },
//   textArea: {
//     minHeight: 80,
//     textAlignVertical: 'top',
//   },
//   row: {
//     flexDirection: "row",
//     justifyContent: "space-between",

//   },
//   halfInput: {
//     width: "48%",
//   },
//   picker: {
//     backgroundColor: `${Colors.Text}05`,
//     borderWidth: 1.5,
//     borderColor: `${Colors.Text}15`,
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 12,
//   },
//   pickerLabel: {
//     fontSize: 16,
//     color: Colors.Text,
//     marginBottom: 8,
//   },
//   difficultyOptions: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   difficultyOption: {
//     flex: 1,
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//     borderRadius: 8,
//     alignItems: "center",
//     marginHorizontal: 4,
//     backgroundColor: `${Colors.Text}08`,
//   },
//   selectedDifficulty: {
//     backgroundColor: Colors.Primary,
//   },
//   difficultyText: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: Colors.Text,
//   },
//   selectedDifficultyText: {
//     color: Colors.Background,
//   },
//   dietaryContainer: {
//     gap: 12,
//   },
//   dietaryOption: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingVertical: 8,
//   },
//   dietaryText: {
//     fontSize: 16,
//     color: Colors.Text,
//     fontWeight: "500",
//   },
//   imagesContainer: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 12,
//   },
//   imageWrapper: {
//     position: "relative",
//   },
//   recipeImage: {
//     width: 80,
//     height: 80,
//     borderRadius: 12,
//   },
//   removeImageBtn: {
//     position: "absolute",
//     top: -6,
//     right: -6,
//     backgroundColor: Colors.Background,
//     borderRadius: 10,
//   },
//   addImageBtn: {
//     width: 80,
//     height: 80,
//     borderRadius: 12,
//     borderWidth: 2,
//     borderColor: `${Colors.Primary}50`,
//     borderStyle: "dashed",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: `${Colors.Primary}08`,
//   },
//   addImageText: {
//     fontSize: 12,
//     color: Colors.Primary,
//     marginTop: 4,
//     fontWeight: "500",
//   },
//   ingredientInputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   ingredientRow: {
//     flex: 1,
//     flexDirection: "row",
//     gap: 8,
//   },
//   ingredientInput: {
//     flex: 2,
//     marginBottom: 0,
//   },
//   quantityInput: {
//     flex: 1,
//     marginBottom: 0,
//   },
//   unitInput: {
//     flex: 1,
//     marginBottom: 0,
//   },
//   addButton: {
//     backgroundColor: Colors.Primary,
//     width: 44,
//     height: 44,
//     borderRadius: 12,
//     justifyContent: "center",
//     alignItems: "center",
//     marginLeft: 8,
//   },
//   ingredientItem: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingHorizontal: 8,
//     borderBottomWidth: 1,
//     borderBottomColor: `${Colors.Text}10`,
//   },
//   ingredientInfo: {
//     flex: 1,
//   },
//   ingredientName: {
//     fontSize: 16,
//     color: Colors.Text,
//     fontWeight: "500",
//     marginBottom: 4,
//   },
//   ingredientQuantity: {
//     fontSize: 14,
//     color: Colors.Text,
//     opacity: 0.7,
//   },
//   stepInputContainer: {
//     flexDirection: "row",
//     alignItems: "flex-start",
//     marginBottom: 12,
//   },
//   stepItem: {
//     flexDirection: "row",
//     alignItems: "flex-start",
//     paddingVertical: 12,
//     paddingHorizontal: 8,
//     borderBottomWidth: 1,
//     borderBottomColor: `${Colors.Text}10`,
//   },
//   stepNumber: {
//     width: 28,
//     height: 28,
//     borderRadius: 14,
//     backgroundColor: Colors.Primary,
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 12,
//     marginTop: 2,
//   },
//   stepNumberText: {
//     fontSize: 14,
//     fontWeight: "bold",
//     color: Colors.Background,
//   },
//   stepContent: {
//     flex: 1,
//     marginRight: 12,
//   },
//   stepText: {
//     fontSize: 16,
//     color: Colors.Text,
//     lineHeight: 22,
//   },
//   tagInputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   tagsContainer: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 8,
//   },
//   tag: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: Colors.Primary,
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 16,
//     gap: 6,
//   },
//   tagText: {
//     fontSize: 14,
//     color: Colors.Background,
//     fontWeight: "500",
//   },
//   actionButtons: {
//     flexDirection: "row",
//     paddingHorizontal: 20,
//     gap: 12,
//     marginBottom: 16,
//   },
//   actionButton: {
//     flex: 1,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 16,
//     borderRadius: 16,
//     gap: 8,
//   },
//   draftButton: {
//     backgroundColor: `${Colors.Primary}15`,
//     borderWidth: 1.5,
//     borderColor: Colors.Primary,
//   },
//   publishButton: {
//     backgroundColor: Colors.Primary,
//   },
//   draftButtonText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: Colors.Primary,
//   },
//   publishButtonText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: Colors.Background,
//   },
//   guidelinesLink: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 16,
//     gap: 8,
//   },
//   guidelinesLinkText: {
//     fontSize: 14,
//     color: Colors.Primary,
//     fontWeight: "500",
//   },
//   bottomSpacer: {
//     height: 100,
//   },
//   emptyDrafts: {
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 80,
//   },
//   emptyDraftsTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: Colors.Text,
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptyDraftsText: {
//     fontSize: 16,
//     color: Colors.Text,
//     opacity: 0.7,
//     textAlign: "center",
//     lineHeight: 22,
//   },
//   draftCard: {
//     backgroundColor: Colors.Background,
//     padding: 20,
//     borderRadius: 16,
//     borderWidth: 1.5,
//     borderColor: `${Colors.Text}10`,
//     marginBottom: 12,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   draftHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "flex-start",
//     marginBottom: 8,
//   },
//   draftTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: Colors.Text,
//     flex: 1,
//     marginRight: 12,
//   },
//   draftPreview: {
//     fontSize: 14,
//     color: Colors.Text,
//     opacity: 0.7,
//     marginBottom: 4,
//   },
//   draftDate: {
//     fontSize: 12,
//     color: Colors.Text,
//     opacity: 0.5,
//   },
//   modalContainer: {
//     flex: 1,
//     backgroundColor: Colors.Background,
//   },
//   modalHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingTop: 60,
//     paddingBottom: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: `${Colors.Text}10`,
//   },
//   modalTitle: {
//     fontSize: 24,
//     fontWeight: "bold",
//     color: Colors.Text,
//   },
//   guidelinesContent: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 20,
//   },
//   guidelinesIntro: {
//     fontSize: 16,
//     color: Colors.Text,
//     lineHeight: 24,
//     marginBottom: 24,
//   },
//   guidelineItem: {
//     flexDirection: "row",
//     alignItems: "flex-start",
//     marginBottom: 16,
//   },
//   guidelineNumber: {
//     width: 24,
//     height: 24,
//     borderRadius: 12,
//     backgroundColor: Colors.Primary,
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 12,
//     marginTop: 2,
//   },
//   guidelineNumberText: {
//     fontSize: 12,
//     fontWeight: "bold",
//     color: Colors.Background,
//   },
//   guidelineText: {
//     flex: 1,
//     fontSize: 16,
//     color: Colors.Text,
//     lineHeight: 22,
//   },
//   tipsSection: {
//     backgroundColor: `${Colors.Primary}08`,
//     padding: 20,
//     borderRadius: 12,
//     marginTop: 20,
//     marginBottom: 40,
//   },
//   tipsTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: Colors.Text,
//     marginBottom: 12,
//   },
//   tip: {
//     fontSize: 14,
//     color: Colors.Text,
//     lineHeight: 20,
//     marginBottom: 8,
//     opacity: 0.8,
//   },
//   gotItButton: {
//     backgroundColor: Colors.Primary,
//     marginHorizontal: 20,
//     marginBottom: 40,
//     paddingVertical: 16,
//     borderRadius: 16,
//     alignItems: "center",
//   },
//   gotItButtonText: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: Colors.Background,
//   },
// });

// export default Add;



import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
} from "react-native";
import Colors from "@/Constants/Color";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { Href, useLocalSearchParams, useRouter } from "expo-router";

const { width } = Dimensions.get("window");

const Add_Recipe = () => {
  const params = useLocalSearchParams();
  const router = useRouter();
  // const [recipeName, setRecipeName] = useState("");
  // const [category, setCategory] = useState("");
  // const [ingredients, setIngredients] = useState("");
  // const [steps, setSteps] = useState("");
  // const [image, setImage] = useState<string | null>(null);


 const [recipeName, setRecipeName] = useState(
  Array.isArray(params.recipeName) ? params.recipeName[0] : params.recipeName ?? ""
);
 const [category, setCategory] = useState(
  Array.isArray(params.category) ? params.category[0] : params.category ?? ""
);
 const [ingredients, setIngredients] = useState(
  Array.isArray(params.ingredients) ? params.ingredients[0] : params.ingredients ?? ""
);

const [steps, setSteps] = useState(
  Array.isArray(params.steps) ? params.steps[0] : params.steps ?? ""
);

const [image, setImage] = useState<string | null>(
  Array.isArray(params.image) ? params.image[0] : params.image ? String(params.image) : null
);

  const [errors, setErrors] = useState({
    recipeName: "",
    category: "",
    ingredients: "",
    steps: "",
    image: "",
  });

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setErrors((prev) => ({ ...prev, image: "" }));
    }
  };

  const handleSubmit = () => {
    let valid = true;
    let newErrors: any = {};

    if (!image) newErrors.image = "Please upload recipe image", valid = false;
    if (!recipeName.trim()) newErrors.recipeName = "Recipe name is required", valid = false;
    if (!category.trim()) newErrors.category = "Category is required", valid = false;
    if (!ingredients.trim()) newErrors.ingredients = "Ingredients are required", valid = false;
    if (!steps.trim()) newErrors.steps = "Steps are required", valid = false;

    setErrors(newErrors);
    if (!valid) return;

    if (params.isEditing === "true") {
      // UPDATE MODE
      router.push({
        pathname: "/my_recipe",
        params: { recipeName, category, ingredients, steps, image }
      });
      Alert.alert("Success", "Recipe updated successfully ✨");
    } else {
      // ADD MODE
      router.push({
        pathname: "/my_recipe",
        params: { recipeName, category, ingredients, steps, image }
      });
      Alert.alert("Success", "Recipe added successfully 🎉");
    }
  };


  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add New Recipe</Text>
        <Text style={styles.headerSubtitle}>
          Share your delicious recipe with the world!
        </Text>
      </View>

      {/* Image Picker */}
      <View style={styles.imageSection}>
        <Text style={styles.sectionLabel}>Recipe Image</Text>
        <TouchableOpacity style={styles.imageUpload} onPress={pickImage}>
          {image ? (
            <View style={styles.imagePreview}>
              <Image source={{ uri: image }} style={styles.recipeImage} />
              <View style={styles.imageOverlay}>
                <Ionicons name="camera" size={24} color="#fff" />
                <Text style={styles.changeText}>Change Image</Text>
              </View>
            </View>
          ) : (
            <View style={styles.uploadPlaceholder}>
              <View style={styles.uploadIcon}>
                <Ionicons name="image-outline" size={32} color={Colors.Primary} />
              </View>
              <Text style={styles.uploadText}>Tap to upload recipe image</Text>
              <Text style={styles.uploadSubtext}>Recommended: 4:3 ratio</Text>
            </View>
          )}
        </TouchableOpacity>
        {errors.image ? <Text style={styles.error}>{errors.image}</Text> : null}
      </View>

      {/* Input fields */}
      <View style={styles.formSection}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Recipe Name</Text>
          <TextInput
            placeholder="Ex: Paneer Butter Masala"
            placeholderTextColor="#999"
            value={recipeName}
            onChangeText={(text) => {
              setRecipeName(text);
              setErrors((prev) => ({ ...prev, recipeName: "" }));
            }}
            style={[
              styles.input,
              errors.recipeName && styles.inputError
            ]}
          />
          {errors.recipeName ? <Text style={styles.error}>{errors.recipeName}</Text> : null}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category</Text>
          <TextInput
            placeholder="Ex: Veg, Non-Veg, Snack, Dessert"
            placeholderTextColor="#999"
            value={category}
            onChangeText={(text) => {
              setCategory(text);
              setErrors((prev) => ({ ...prev, category: "" }));
            }}
            style={[
              styles.input,
              errors.category && styles.inputError
            ]}
          />
          {errors.category ? <Text style={styles.error}>{errors.category}</Text> : null}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Ingredients</Text>
          <TextInput
            placeholder="List all ingredients with quantities...
Ex:
• 200g Paneer
• 2 Tomatoes..."
            placeholderTextColor="#999"
            value={ingredients}
            onChangeText={(text) => {
              setIngredients(text);
              setErrors((prev) => ({ ...prev, ingredients: "" }));
            }}
            style={[
              styles.textArea,
              errors.ingredients && styles.inputError
            ]}
            multiline
            textAlignVertical="top"
          />
          {errors.ingredients ? <Text style={styles.error}>{errors.ingredients}</Text> : null}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Steps</Text>
          <TextInput
            placeholder="Explain the cooking steps in detail...
Ex:
1. Heat oil in a pan
2. Add onions and sauté
3. Add tomatoes and cook..."
            placeholderTextColor="#999"
            value={steps}
            onChangeText={(text) => {
              setSteps(text);
              setErrors((prev) => ({ ...prev, steps: "" }));
            }}
            style={[
              styles.textArea,
              styles.stepsInput,
              errors.steps && styles.inputError
            ]}
            multiline
            textAlignVertical="top"
          />
          {errors.steps ? <Text style={styles.error}>{errors.steps}</Text> : null}
        </View>
      </View>

      {/* Submit Button */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>
          {params.isEditing === "true" ? "Update Recipe" : "Submit Recipe"}
        </Text>
        <Ionicons name="send" size={20} color="#fff" style={styles.buttonIcon} />
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.05)",
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.Primary,
    marginBottom: 6,
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 16,
    color: Colors.Text,
    opacity: 0.7,
    textAlign: "center",
    lineHeight: 20,
  },
  imageSection: {
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.Text,
    marginBottom: 12,
    marginLeft: 4,
  },
  imageUpload: {
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  imagePreview: {
    position: "relative",
  },
  recipeImage: {
    width: "100%",
    height: 200,
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  changeText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
  },
  uploadPlaceholder: {
    height: 160,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  uploadIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(74, 111, 161, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.Primary,
    marginBottom: 4,
    textAlign: "center",
  },
  uploadSubtext: {
    fontSize: 12,
    color: Colors.Text,
    opacity: 0.6,
    textAlign: "center",
  },
  formSection: {
    marginTop: 8,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.Text,
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.Text,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  textArea: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.Text,
    height: 120,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  stepsInput: {
    height: 140,
  },
  inputError: {
    borderWidth: 1,
    borderColor: "#FF3B30",
  },
  error: {
    color: "#FF3B30",
    fontSize: 14,
    marginTop: 6,
    marginLeft: 8,
    fontWeight: "500",
  },
  button: {
    backgroundColor: Colors.Primary,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: Colors.Primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginTop: 16,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  buttonIcon: {
    marginLeft: 8,
  },
});

export default Add_Recipe;

