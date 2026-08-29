import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,

  StatusBar,
  Animated,
  Easing,
  ImageBackground,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';


const Background=require('../../assets/background.png')
const FEATURES = [
  {
    icon: 'pencil-outline',
    title: 'Post your',
    subtitle: 'requirements',
  },
  {
    icon: 'account-group-outline',
    title: 'Get offers from',
    subtitle: 'verified landlords',
  },
  {
    icon: 'shield-check-outline',
    title: 'Choose and',
    subtitle: 'move in safely',
  },
];

const COLORS = {
  background: '#F7F7F3',
  white: '#FFFFFF',

  primary: '#174D3A',
  primaryDark: '#103B2C',

  text: '#17211D',
  secondaryText: '#66706B',

  border: '#DDE3DF',

  softGreen: '#EAF2ED',
  softGreenDark: '#DCE9DF',

  gray: '#BFC7C2',
};

export default function OnboardingScreen({navigation }) {


  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoTranslate = useRef(new Animated.Value(-15)).current;

  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslate = useRef(new Animated.Value(25)).current;

  const imageOpacity = useRef(new Animated.Value(0)).current;
  const imageScale = useRef(new Animated.Value(0.96)).current;

  const featuresOpacity = useRef(new Animated.Value(0)).current;
  const featuresTranslate = useRef(new Animated.Value(20)).current;

  const buttonsOpacity = useRef(new Animated.Value(0)).current;
  const buttonsTranslate = useRef(new Animated.Value(25)).current;
  const  router=useRouter();
  useEffect(() => {
    Animated.sequence([
      
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 450,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(logoTranslate, {
          toValue: 0,
          duration: 450,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]),

      
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(titleTranslate, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]),

      
      Animated.parallel([
        Animated.timing(imageOpacity, {
          toValue: 1,
          duration: 600,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(imageScale, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]),

     
      Animated.parallel([
        Animated.timing(featuresOpacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(featuresTranslate, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]),

      Animated.parallel([
        Animated.timing(buttonsOpacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(buttonsTranslate, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);


  



  return (
    <View style={styles.root}>
      
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      <SafeAreaView style={styles.safeArea}>
        

        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [
                {
                  translateY: logoTranslate,
                },
              ],
            },
          ]}
        >
          <View style={styles.logoIcon}>
            <MaterialCommunityIcons
              name="home-outline"
              size={25}
              color={COLORS.white}
            />
          </View>

          <View>
            <Text style={styles.logoText}>
              RENT <Text style={styles.logoAccent}>REVERSE</Text>
            </Text>

            <Text style={styles.logoSubtitle}>
              Tenants post. Landlords reach you.
            </Text>
          </View>
        </Animated.View>

        

        <Animated.View
          style={[
            styles.textSection,
            {
              opacity: titleOpacity,
              transform: [
                {
                  translateY: titleTranslate,
                },
              ],
            },
          ]}
        >
          <Text style={styles.headline}>
            Find the right{'\n'}
            home{'\n'}
            <Text style={styles.headlineAccent}>the easy way.</Text>
          </Text>

          <Text style={styles.description}>
            Post what you need and let trusted landlords
            come to you.
          </Text>
        </Animated.View>

        

        <Animated.View
          style={[
            styles.imageContainer,
            {
              opacity: imageOpacity,
              transform: [
                {
                  scale: imageScale,
                },
              ],
            },
          ]}
        >
          <Image
            source={Background}
            style={styles.heroImage}
            resizeMode="cover"
          />

         
          <View style={styles.imageLabel}>
            <MaterialCommunityIcons
              name="shield-check"
              size={15}
              color={COLORS.primary}
            />

            <Text style={styles.imageLabelText}>
              Find your next home
            </Text>
          </View>
        </Animated.View>


        <Animated.View
          style={[
            styles.featuresContainer,
            {
              opacity: featuresOpacity,
              transform: [
                {
                  translateY: featuresTranslate,
                },
              ],
            },
          ]}
        >
          {FEATURES.map((feature) => (
            <View
              key={feature.icon}
              style={styles.featureCard}
            >
              <View style={styles.featureIcon}>
                <MaterialCommunityIcons
                  name={feature.icon}
                  size={23}
                  color={COLORS.primary}
                />
              </View>

              <Text style={styles.featureTitle}>
                {feature.title}
              </Text>

              <Text style={styles.featureSubtitle}>
                {feature.subtitle}
              </Text>
            </View>
          ))}
        </Animated.View>

        

        <View style={styles.pagination}>
          <View
            style={[
              styles.dot,
              styles.activeDot,
            ]}
          />

          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>


        <Animated.View
          style={[
            styles.buttonsContainer,
            {
              opacity: buttonsOpacity,
              transform: [
                {
                  translateY: buttonsTranslate,
                },
              ],
            },
          ]}
        >
          

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.primaryButton}
            onPress={() => router.push('/sigup?role=tenant')} 
          >
            <View style={styles.buttonIconContainer}>
              <Ionicons
                name="home"
                size={22}
                color={COLORS.white}
              />
            </View>

            <View style={styles.buttonTextContainer}>
              <Text style={styles.primaryButtonTitle}>
                Home
              </Text>

              <Text style={styles.primaryButtonSubtitle}>
                I need a house
              </Text>
            </View>

            <Ionicons
              name="arrow-forward"
              size={22}
              color={COLORS.white}
            />
          </TouchableOpacity>


          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.secondaryButton}
            onPress={{}}
          >
            <View style={styles.secondaryIconContainer}>
              <MaterialCommunityIcons
                name="office-building-outline"
                size={22}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.buttonTextContainer}>
              <Text style={styles.secondaryButtonTitle}>
                I'm a Landlord
              </Text>
              <Text style={styles.secondaryButtonSubtitle}>
                I have a house
              </Text>
            </View>

            <Ionicons
              name="arrow-forward"
              size={21}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </Animated.View>

        <Text style={styles.footerText}>
          You can switch between tenant and landlord anytime.
        </Text>
      </SafeAreaView>
 </View>
  );
}



const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor:'white'
  },

  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  logoIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,

    backgroundColor: COLORS.primary,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 12,
  },

  logoText: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1.6,
    color: COLORS.text,
  },

  logoAccent: {
    color: COLORS.primary,
  },

  logoSubtitle: {
    marginTop: 3,
    fontSize: 11.5,
    color: COLORS.secondaryText,
  },

  
  textSection: {
    marginTop: 20,
  },

  headline: {
    fontSize: 34,
    lineHeight: 39,

    fontWeight: '800',

    color: COLORS.text,

    letterSpacing: -0.8,
  },

  headlineAccent: {
    color: COLORS.primary,
  },

  description: {
    marginTop: 10,

    fontSize: 14.5,
    lineHeight: 21,

    color: COLORS.secondaryText,

    maxWidth: '90%',
  },

 

  imageContainer: {
    marginTop: 17,

    height: 215,

    borderRadius: 24,

    overflow: 'hidden',

    backgroundColor: COLORS.softGreen,

    position: 'relative',
  },

  heroImage: {
    width: '100%',
    height: '100%',
  },

  imageLabel: {
    position: 'absolute',

    left: 14,
    bottom: 14,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: 'rgba(255,255,255,0.94)',

    paddingHorizontal: 12,
    paddingVertical: 8,

    borderRadius: 20,
  },

  imageLabelText: {
    marginLeft: 6,

    fontSize: 11.5,
    fontWeight: '600',

    color: COLORS.primary,
  },

  

  featuresContainer: {
    flexDirection: 'row',

    marginTop: 14,

    gap: 8,
  },

  featureCard: {
    flex: 1,

    minHeight: 105,

    backgroundColor: COLORS.white,

    borderRadius: 16,

    paddingHorizontal: 6,
    paddingVertical: 12,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.border,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 6,

    elevation: 1,
  },

  featureIcon: {
    width: 39,
    height: 39,

    borderRadius: 20,

    backgroundColor: COLORS.softGreen,

    alignItems: 'center',
    justifyContent: 'center',

    marginBottom: 7,
  },

  featureTitle: {
    fontSize: 10.5,
    fontWeight: '700',

    color: COLORS.text,

    textAlign: 'center',

    lineHeight: 14,
  },

  featureSubtitle: {
    fontSize: 10.5,
    fontWeight: '700',

    color: COLORS.text,

    textAlign: 'center',

    lineHeight: 14,
  },

  /*
   * ================================================
   * PAGINATION
   * ================================================
   */

  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 13,
    marginBottom: 12,
  },

  dot: {
    width: 6,
    height: 6,

    borderRadius: 3,

    backgroundColor: COLORS.gray,

    marginHorizontal: 4,
  },

  activeDot: {
    width: 18,

    backgroundColor: COLORS.primary,
  },

  /*
   * ================================================
   * BUTTONS
   * ================================================
   */

  buttonsContainer: {
    gap: 9,
  },

  primaryButton: {
    minHeight: 58,

    backgroundColor: COLORS.primary,

    borderRadius: 17,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 14,
  },

  buttonIconContainer: {
    width: 38,
    height: 38,

    borderRadius: 12,

    backgroundColor: 'rgba(255,255,255,0.12)',

    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonTextContainer: {
    flex: 1,

    marginLeft: 11,
  },

  primaryButtonTitle: {
    fontSize: 15,
    fontWeight: '700',

    color: COLORS.white,
  },

  primaryButtonSubtitle: {
    marginTop: 2,

    fontSize: 11,

    color: 'rgba(255,255,255,0.72)',
  },

  /*
   * LANDLORD BUTTON
   */

  secondaryButton: {
    minHeight: 58,

    backgroundColor: COLORS.white,

    borderRadius: 17,

    borderWidth: 1.2,
    borderColor: COLORS.primary,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 14,
  },

  secondaryIconContainer: {
    width: 38,
    height: 38,

    borderRadius: 12,

    backgroundColor: COLORS.softGreen,

    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryButtonTitle: {
    fontSize: 15,
    fontWeight: '700',

    color: COLORS.primary,
  },

  secondaryButtonSubtitle: {
    marginTop: 2,

    fontSize: 11,

    color: COLORS.secondaryText,
  },

  /*
   * ================================================
   * FOOTER
   * ================================================
   */

  footerText: {
    textAlign: 'center',

    marginTop: 10,
    marginBottom: 3,

    fontSize: 10.5,

    color: COLORS.secondaryText,
  },
});