import { ASSETS } from '@/constants/assets';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, FlatList, Image, KeyboardAvoidingView, Modal, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function PostDetailsScreen() {
    const { uri } = useLocalSearchParams();
    const router = useRouter();
    const imageUri = typeof uri === 'string' ? uri : (Array.isArray(uri) ? uri[0] : '');

    const [liked, setLiked] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [comments, setComments] = useState<string[]>([]);

    const handlePostComment = () => {
        if (commentText.trim()) {
            setComments([...comments, commentText]);
            setCommentText('');
        }
    };

    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={28} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Posts</Text>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>

                <View style={styles.profileRow}>
                    <View style={styles.profileLeft}>
                        <Image source={{ uri: ASSETS.profileImage }} style={styles.avatar} />
                        <View>
                            <Text style={styles.username}>mynameisfabricio</Text>
                            <Text style={styles.location}>Brasil</Text>
                        </View>
                    </View>
                    <Feather name="more-vertical" size={24} color="#fff" />
                </View>


                <Image source={{ uri: imageUri }} style={styles.postImage} resizeMode="cover" />



                <View style={styles.iconBar}>
                    <View style={styles.iconLeft}>
                        <TouchableOpacity style={styles.iconButton} onPress={() => setLiked(!liked)}>
                            <Ionicons name={liked ? "heart" : "heart-outline"} size={28} color={liked ? "#ff3040" : "#fff"} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton} onPress={() => setModalVisible(true)}>
                            <Ionicons name="chatbubble-outline" size={26} color="#fff" style={{ transform: [{ scaleX: -1 }] }} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton}>
                            <Feather name="send" size={26} color="#fff" />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity>
                        <Feather name="bookmark" size={28} color="#fff" />
                    </TouchableOpacity>
                </View>


                <View style={styles.captionSection}>
                    <View style={styles.likesRow}>
                        <View style={styles.likedAvatarContainer}>
                            <Image source={{ uri: ASSETS.profileImage }} style={styles.likedAvatar} />
                        </View>
                        <Text style={styles.likesText}>
                            Curtido por <Text style={styles.boldText}>ondinabp</Text> e <Text style={styles.boldText}>outras pessoas</Text>
                        </Text>
                    </View>
                    <Text style={styles.captionText}>
                        <Text style={styles.boldText}>mynameisfabricio</Text> Sabe aquele short que deixa você confortável o dia inteiro, e ainda garante est... <Text style={styles.moreText}>mais</Text>
                    </Text>
                    <Text style={styles.dateText}>10 de agosto de 2025</Text>
                </View>

            </ScrollView>

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <View style={styles.modalHandle} />
                            <Text style={styles.modalTitle}>Comentários</Text>
                        </View>

                        {comments.length === 0 ? (
                            <View style={styles.emptyState}>
                                <Text style={styles.emptyStateTitle}>Ainda não há nenhum comentário</Text>
                                <Text style={styles.emptyStateSubtitle}>Inicie a conversa.</Text>
                            </View>
                        ) : (
                            <FlatList
                                data={comments}
                                keyExtractor={(item, index) => index.toString()}
                                renderItem={({ item }) => (
                                    <View style={styles.commentItem}>
                                        <Image source={{ uri: ASSETS.profileImage }} style={styles.commentAvatar} />
                                        <Text style={styles.commentText}><Text style={styles.boldText}>Você</Text> {item}</Text>
                                    </View>
                                )}
                                contentContainerStyle={{ padding: 16 }}
                            />
                        )}

                        <KeyboardAvoidingView
                            behavior={Platform.OS === "ios" ? "padding" : "height"}
                            style={styles.keyboardAvoidingView}
                        >
                            <View style={styles.inputContainer}>
                                <Image source={{ uri: ASSETS.profileImage }} style={styles.inputAvatar} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Deixe um comentário para mynameisfabricio"
                                    placeholderTextColor="#666"
                                    value={commentText}
                                    onChangeText={setCommentText}
                                />
                                {commentText.length > 0 && (
                                    <TouchableOpacity onPress={handlePostComment}>
                                        <Text style={styles.postButtonText}>Publicar</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </KeyboardAvoidingView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        height: 50,
    },
    headerTitle: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    profileLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginRight: 10,
    },
    username: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    location: {
        color: '#fff',
        fontSize: 12,
    },
    postImage: {
        width: width,
        height: width * 1.25,
    },

    iconBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    iconLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        marginRight: 16,
    },
    captionSection: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    likesRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    likedAvatarContainer: {
        marginRight: 6,
    },
    likedAvatar: {
        width: 20,
        height: 20,
        borderRadius: 10,
    },
    likesText: {
        color: '#fff',
        fontSize: 14,
    },
    boldText: {
        fontWeight: 'bold',
    },
    captionText: {
        color: '#fff',
        fontSize: 14,
        lineHeight: 18,
    },
    moreText: {
        color: '#888',
    },
    dateText: {
        color: '#888',
        fontSize: 12,
        marginTop: 6,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#1C1C1C',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        height: height * 0.7,
        paddingBottom: Platform.OS === 'ios' ? 40 : 0,
    },
    modalHeader: {
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 0.5,
        borderBottomColor: '#333',
    },
    modalHandle: {
        width: 40,
        height: 4,
        backgroundColor: '#555',
        borderRadius: 2,
        marginBottom: 10,
    },
    modalTitle: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -50,
    },
    emptyStateTitle: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 24,
        textAlign: 'center',
        marginBottom: 8,
    },
    emptyStateSubtitle: {
        color: '#888',
        fontSize: 14,
    },
    keyboardAvoidingView: {
        borderTopWidth: 0.5,
        borderTopColor: '#333',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#1C1C1C',
    },
    inputAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginRight: 12,
    },
    input: {
        flex: 1,
        color: '#fff',
        fontSize: 14,
        height: 40,
    },
    postButtonText: {
        color: '#0095f6',
        fontWeight: 'bold',
        marginLeft: 12,
    },
    commentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    commentAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginRight: 12,
    },
    commentText: {
        color: '#fff',
        fontSize: 14,
        flex: 1,
    },
});
